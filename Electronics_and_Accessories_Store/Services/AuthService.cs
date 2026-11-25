using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Electronics_and_Accessories_Store.Common;
using Electronics_and_Accessories_Store.Data;
using Electronics_and_Accessories_Store.Dtos;
using Electronics_and_Accessories_Store.Models;

namespace Electronics_and_Accessories_Store.Services;

public class AuthService
{
    private readonly AppDbContext _db;
    private readonly JwtService _jwt;
    private readonly PasswordHasher<User> _hasher = new();

    public AuthService(AppDbContext db, JwtService jwt)
    {
        _db = db;
        _jwt = jwt;
    }

    public async Task<Result> Register(RegisterDto dto)
    {
        var phoneTaken = await _db.Users
            .AnyAsync(u => u.Phone == dto.Phone);
        if (phoneTaken)
            return Result.Conflict("Этот телефон уже зарегистрирован");

        var user = new User
        {
            Name = dto.Name,
            Phone = dto.Phone,
            Role = Roles.User
        };
        user.PasswordHash = _hasher.HashPassword(user, dto.Password);

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return Result.Ok(new AuthResponseDto
        {
            Token = _jwt.CreateToken(user),
            User = ToDto(user)
        });
    }

    public async Task<Result> Login(LoginDto dto)
    {
        var user = await _db.Users
            .FirstOrDefaultAsync(u => u.Phone == dto.Phone);

        if (user == null ||
            _hasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password)
            == PasswordVerificationResult.Failed)
        {
            return Result.Unauthorized("Неверный телефон или пароль");
        }

        return Result.Ok(new AuthResponseDto
        {
            Token = _jwt.CreateToken(user),
            User = ToDto(user)
        });
    }

    public async Task<Result> Me(string? idText)
    {
        if (!int.TryParse(idText, out var id))
            return Result.Unauthorized("Неверный токен");

        var user = await _db.Users.FindAsync(id);
        if (user == null)
            return Result.Unauthorized("Пользователь не найден");

        return Result.Ok(ToDto(user));
    }

    private static UserDto ToDto(User user)
    {
        return new UserDto
        {
            Id = user.Id,
            Name = user.Name,
            Phone = user.Phone,
            Role = user.Role
        };
    }
}
