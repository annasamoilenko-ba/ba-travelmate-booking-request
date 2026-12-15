# TravelMate — Date of birth at registration

**Register User** · `POST {{baseUrl}}/auth/register` · `application/json`

## Request change

Replace `is_adult` with a required `dateOfBirth` field. The server uses it to check that the user is at least 18. Other registration checks remain unchanged.
| Field | JSON type | Required | Nullable | Format | Example |
|---|---|---|---|---|---|
| `dateOfBirth` | string | Yes | No | ISO 8601 date, `YYYY-MM-DD`, without time or time zone | `"1995-08-21"` |

### Example request body

```json
{
  "email": "newuser@example.com",
  "password": "SecurePass123!",
  "firstName": "New",
  "lastName": "User",
  "phone": "+1-555-000-0000",
  "dateOfBirth": "1995-08-21"
}
```

## Age and validation rules

- Age is counted in full years on the registration date (server date, UTC).
- Users can register from their 18th birthday. Users born on 29 February turn 18 on 1 March in non-leap years.
- Maximum age is 120 years, to catch typos (e.g. `1095` instead of `1995`).
- Checks run in order. On the first failure, the server returns the error below and does not create an account.

| # | Invalid input | HTTP status | code | message |
|---|---|---|---|---|
| 1 | Missing field, `null`, empty or whitespace-only string | `400 Bad Request` | `VALIDATION_ERROR` | Date of birth is required |
| 2 | Non-string value, e.g. `true` | `400 Bad Request` | `VALIDATION_ERROR` | Date of birth must be a string |
| 3 | Incorrect format, e.g. `"21/08/1995"` or a timestamp | `400 Bad Request` | `VALIDATION_ERROR` | Date of birth must be in YYYY-MM-DD format |
| 4 | Nonexistent calendar date, e.g. `"2001-02-29"` | `400 Bad Request` | `VALIDATION_ERROR` | Date of birth must be a valid calendar date |
| 5 | Date after the registration date | `400 Bad Request` | `VALIDATION_ERROR` | Date of birth cannot be in the future |
| 6 | User is older than 120 years | `400 Bad Request` | `VALIDATION_ERROR` | Date of birth must be a realistic date |
| 7 | User has not yet turned 18 | `422 Unprocessable Entity` | `USER_UNDERAGE` | You must be at least 18 years old to register |

Errors use the existing API format: `code` + human-readable `message`. Checks 1–6 are validation errors. Check 7 returns `422`, not `409`: the date is valid, but the user fails the age rule, which is not a resource conflict.

### Example error responses

Validation error (`400 Bad Request`):

```json
{
  "code": "VALIDATION_ERROR",
  "message": "Date of birth must be in YYYY-MM-DD format"
}
```

Age requirement not met (`422 Unprocessable Entity`):

```json
{
  "code": "USER_UNDERAGE",
  "message": "You must be at least 18 years old to register"
}
```

## Successful response

If all checks pass, the server creates the account, saves `dateOfBirth` as a date without time and returns `201 Created` with `dateOfBirth` in `YYYY-MM-DD` format and without `is_adult`.

```json
{
  "id": 6,
  "email": "newuser@example.com",
  "firstName": "New",
  "lastName": "User",
  "phone": "+1-555-000-0000",
  "dateOfBirth": "1995-08-21",
  "createdAt": "2026-12-15T15:14:00Z"
}
```

## Proposal: handling `is_adult` (to be confirmed)

- If a client still sends `is_adult`, the server ignores it and does not return an error.
- Existing users keep their accounts and are asked to add their date of birth at their next login.
- The `is_adult` field is removed after all existing users have a date of birth.

To be confirmed with the product team before development.
