
import httpStatus from 'http-status';
import mongoose from 'mongoose';
import config from '../../config';
import AppError from '../../errors/AppError';
import { TAdmin } from '../Admin/admin.interface';
import { Admin } from '../Admin/admin.model';
import { TUser } from './user.interface';
import { User } from './user.model';
import { sendImageToCloudinary } from '../../utils/sendImageToCloudinary';
import { Types } from 'mongoose';


// eslint-disable-next-line @typescript-eslint/no-explicit-any
const createAdminIntoDB = async (file: any, password: string, payload: TAdmin) => {
  // create a user object
  const userData: Partial<TUser> = {};

  //if password is not given , use deafult password
  userData.password = password || (config.default_password as string);

  //set UserIntoDB,
  userData.role = 'admin';
  userData.email = payload.email;

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    if (file) {

      const imageName = `${Date.now()}_${Math.floor(Math.random() * 1000000)}_${payload?.name?.firstName}`
      const path = file?.path;
    const {secure_url} = await sendImageToCloudinary(imageName,path) as { secure_url: string }
    payload.profileImg=secure_url

    }

   
    // create a user (transaction-1)
    const newUser = await User.create([userData], { session });

    //create a admin
    if (!newUser.length) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Failed to create admin');
    }
    // set _id as user
    payload.user = newUser[0]._id; //reference _id
    // create a admin (transaction-2)
    const newAdmin = await Admin.create([payload], { session });

    if (!newAdmin.length) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Failed to create admin');
    }

    await session.commitTransaction();
    await session.endSession();

    return newAdmin;
  } catch (err) {
    await session.abortTransaction();
    await session.endSession();
    throw new Error(err as string);
  }
};
const getMe = async (userId:string,role:string) => {

  const result = await User.findOne({_id:userId,role:role})


return result
}
const changeStatus = async (id: string, payload: { status: string }) => {
  const result = await User.findByIdAndUpdate(
    new Types.ObjectId(id),
    payload,
    {
      new: true
    }
  );
  return result;
}

export const UserServices = {
  createAdminIntoDB,
  getMe,
  changeStatus
};
