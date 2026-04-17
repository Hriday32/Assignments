import Logger from "./logUtils";
import constants from "../constant/constants";
import { User } from "../../modules/module-user/user.model";
import bcrypt from "bcrypt";
//* Create SUPERADMIN
const adminSeeder = async () => {
  try {
    const email = constants.SUPERADMIN.email;
    const password = constants.SUPERADMIN.password;
    if (email === "" || password === "") {
      Logger.error(
        "Please set SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASS in .env file"
      );
      return;
    }
    Logger.info(email,"email");
    const existingAdmin = await User.findOne({
      role: "SUPERADMIN",
    });
    if (existingAdmin) {
      Logger.info("Default admin user already exists.");
      return;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const adminUser = new User({
      role: constants.USERROLE.SUPERADMIN,
      isSuperAdmin: true,
      fullName: "SUPERADMIN",
      gender: "MALE",
      contact:9814545454,
      userId:"sadmin",
      profileImage:"https://cdn.vectorstock.com/i/500p/16/38/sa-creative-logo-designs-letter-design-vector-55261638.jpg" ,
      password: hashedPassword,
      email: email,
      address:{
        location: "Mahadevstan, Koteshar",
        city: "Koteshar",
        country: "Nepal",
      },
      isActive:true,
    });

    await adminUser.save();
    Logger.info("Default admin user created successfully.");
  } catch (error: any) {
    Logger.error("Error seeding admin user:", error);
  }
};
export { adminSeeder };
