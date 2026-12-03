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
        var email = dto.Email.Trim().ToLowerInvariant();
        var phone = dto.Phone.Trim();

        if (await _db.Users.AnyAsync(u => u.Email.ToLower() == email))
            return Result.Conflict("Пользователь с такой почтой уже зарегистрирован");

        if (await _db.Users.AnyAsync(u => u.Phone == phone))
            return Result.Conflict("Этот телефон уже зарегистрирован");

        var user = new User
        {
            Name = dto.Name.Trim(),
            Email = email,
            Phone = phone,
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
        var identifier = (dto.Login ?? dto.Email ?? dto.Phone ?? "").Trim();
        if (identifier.Length == 0)
            return Result.BadRequest("Укажите почту или телефон");

        var email = identifier.ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u =>
            u.Email.ToLower() == email || u.Phone == identifier);

        if (user == null ||
            _hasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password)
            == PasswordVerificationResult.Failed)
        {
            return Result.Unauthorized("Неверная почта или пароль");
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
            Email = user.Email,
            Phone = user.Phone,
            Role = user.Role
        };
    }
}
