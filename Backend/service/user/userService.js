
import bcrypt from "bcryptjs";
import { generatePassword } from "../../utils/passwordGeneratoer.js";
import { createUserRepository } from "../../repositories/users/user.js";
import { accountCreatedTemplate } from "../../templates/accountcreated.template.js";

export const createUserService = async ({
  userName,
  email,
  name,
  role,
}) => {
  
  const existingUser =
    await findUserByEmailOrUserName(
      email,
      userName
    );

  if (existingUser) {
    throw new Error("User already exists");
  }

  // Generate Password
  const plainPassword = generatePassword();

  // Hash Password
  const hashedPassword = await bcrypt.hash(
    plainPassword,
    10
  );

  // Create User
  const user = await createUserRepository({
    userName,
    email,
    name,
    role: role || "USER",
    password: hashedPassword,
  });

  // Send Mail
  await sendMail({
    to: email,
    subject: "Account Created Successfully",
    html: accountCreatedTemplate({
      name,
      email,
      password: plainPassword,
    }),
  });

  return user;
};