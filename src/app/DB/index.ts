import config from "../config";
import { USER_ROLE } from "../modules/user/user.constant";
import { User } from "../modules/user/user.model";

const superUser = {
    email: "mmehedihasanjoyv@gmail.com",
    password: config.super_admin_password,
    needsPasswordChange: false,
    role: USER_ROLE.superAdmin,
    status: 'in-progress',
    isDeleted: false,
};
const seedSuperAdmin = async () => {
    try {
        const isSuperAdminExists = await User.findOne({ email: superUser.email })
        if (!isSuperAdminExists) {
            await User.create(superUser)
            console.log('Super admin seeded successfully!');
        } else {
            console.log('Super admin already exists!');
        }
    } catch (error) {
        console.error('Error seeding super admin:', error);
        throw error;
    }
}
export default seedSuperAdmin;