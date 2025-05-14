
export const passwordValidationConfig = [
    {
      type: 'required',
      message: 'Password is required',
    },
    {
      type: 'minLength',
      value: 8,
      message: 'Must contain at least 8 characters',
    },
    {
      type: 'regex',
      value: /[a-z]/,
      message: 'Must contain a lowercase letter',
    },
    {
      type: 'regex',
      value: /[A-Z]/,
      message: 'Must contain an uppercase letter',
    },
    {
      type: 'regex',
      value: /[0-9]/,
      message: 'Must contain a number',
    },
    {
      type: 'regex',
      value: /[!@#$%^&*(),.?":{}|<>]/,
      message: 'Must contain a special character',
    }
  ];

export const password2ValidationConfig = passwordValidationConfig;
password2ValidationConfig.push({
    type: 'matchField',
    fieldtoMatch:'password',
    message: 'Confirm Password must match Password'
});
  

export const emailValidationConfig = [
    {
      type: 'required',
      message: 'Email is required',
    },
    {
      type: 'regex',
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Email is invalid',
    }
  ]


// this config is used by a form validator to validate fields. (We have to ensure that form fields are present in validation fields.)
export const LOGIN_VALIDATION_CONFIG = {
    email : emailValidationConfig,
    password : passwordValidationConfig
}

export const SIGNUP_VALIDATION_CONFIG = {
    email : emailValidationConfig,
    password : passwordValidationConfig,
    password2: password2ValidationConfig
}

export const FORGOTPASS_VALIDATION_CONFIG = {
    email : emailValidationConfig,
}

export const RESETPASS_VALIDATION_CONFIG = {
    password : passwordValidationConfig,
    password2: password2ValidationConfig
}
  

// similarly define valiation configs for other forms and use them. this is used by validate method custom built

