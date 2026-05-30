# Authentication

## Sign up

- start app with Signup screen
- enter signup info and click signup
- signup button calls this endpoint `http://laravel-auth-api-opal.vercel.app/api/register`
- this endpoint will send 6-digits code to your entered email
- then, should navigate to Verify Account screen
- note that register endpoint above will return 'token' as a response, which will be needed later

```
// register body

{
    "first_name": "John",
    "last_name": "Doe",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
}
```

## Verify account

- in verify account screen, allows user to enter 6-digits code
- click button verify, should call endpoint `http://laravel-auth-api-opal.vercel.app/api/email/verify/check`
- this endpoint is used to check if the entered 6-digits code is correct
- note that this endpoint needs token, so can add token in header authorization and for the token, can get from register above to use
- if correct 6-digits code, navigate to login screen

```
// verify code body
// need token in headers

{
    "code": "980610"
}
```

## Login

- in login screen, enter info and click login button
- login button should call endpoint `http://laravel-auth-api-opal.vercel.app/api/login`
- this endpoint response will include 'token' and 'is_verify'
- 'is_verify' is a boolean that will let us know if the account has or has not been verified
- because there's this scenario where user already signup account but hasn't verified
- before navigate user to home screen, should check, if is_verify=true, means already verify, so navigate to home screen
- if is_verify=false, navigate user back to Verify Account screen
  - when navigate user back to Verify Account screen, must call endpoint `http://laravel-auth-api-opal.vercel.app/api/email/verify/send` to send 6-digits code to user's email manually
  - note that this send verify email endpoint doesn't need body but needs token, so can take token that got from login earlier to use with it
  - in Verify Account screen, it's the same flow as Verify account above. User enters code, clicks verify and it calls check verify code endpoint
  - if code is correct, navigate user directly to home screen, no need to login

```
// login body

{
    "email": "test@example.com",
    "password": "password123"
}
```

## Forget password

- in login screen, there's a forget password button
- click on it, will navigate to Reset Password screen
- in Reset password screen, user enters email, click next should call endpoint `http://laravel-auth-api-opal.vercel.app/api/forgot-password/send-code` and navigate to Create New Password screen
- this endpoint sends 6-digits code to entered email
- note that this endpoint doesn't need token

```
// send code body

{
    "email": "test@example.com"
}
```

## Create new password

- in create new password screen, should have 3 inputs
- code, new password, confirm new password
- should get 6-digits code from send email earlier in forget password
- click reset button and calls endpoint `http://laravel-auth-api-opal.vercel.app/api/forgot-password/reset`
- after reset password successfully, navigate user to login screen

```
// reset password body

{
    // don't need user to enter email again, just get from forget password screen
    "email": "test@example.com",
    "code": "498148",
    "password": "newpassword123",
    "password_confirmation": "newpassword123"
}
```
