import axiosInstance from '../axiosInstance';
import {LoginRequest, LoginResponse} from '../types';

export const loginFetcher = async (data: LoginRequest): Promise<any> => {
  try {
    const formData = new FormData();
    formData.append('usr', data.usr);
    formData.append('pwd', data.pwd);

    console.log(
      'Making request to:',
      `${axiosInstance.defaults.baseURL}/login`,
    );

    const response = await axiosInstance.post<LoginResponse>(
      '/login',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }

  return;
};
