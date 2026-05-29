// templates/accountCreated.template.js

export const accountCreatedTemplate = ({
  name,
  email,
  password,
}) => {
  return `
  
  <div style="
    background:#f4f7fb;
    padding:40px;
    font-family:Arial;
  ">
  
    <div style="
      max-width:600px;
      background:white;
      margin:auto;
      border-radius:12px;
      overflow:hidden;
      box-shadow:0 2px 10px rgba(0,0,0,0.1);
    ">
    
      <div style="
        background:#1565c0;
        color:white;
        padding:25px;
        text-align:center;
      ">
        <h1>Account Created</h1>
      </div>

      <div style="padding:30px;">
      
        <h2 style="color:#1565c0;">
          Welcome ${name}
        </h2>

        <p style="font-size:16px;color:#444;">
          Your account has been created successfully.
        </p>

        <div style="
          background:#f5f9ff;
          padding:20px;
          border-radius:10px;
          margin-top:20px;
        ">
        
          <p>
            <strong>Email:</strong> ${email}
          </p>

          <p>
            <strong>Password:</strong> ${password}
          </p>

        </div>

        <p style="
          margin-top:20px;
          color:#666;
        ">
          Please login and change your password.
        </p>

      </div>

    </div>

  </div>
  `;
};