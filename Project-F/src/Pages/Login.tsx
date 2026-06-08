import { useForm } from 'react-hook-form';
import axios from 'axios';
import { setToken } from "../Store/authSlice";
import { useDispatch } from "react-redux";
import { Navigate, useNavigate } from 'react-router-dom';

function Login() {

  const dispatch = useDispatch();
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<formatData>();

  type formatData = {
    email: string;
    password: string
  }
  const onSubmit = async (data: formatData) => {
    try {
      const Response = await axios.post("http://127.0.0.1:3000/login", data);
      if (Response) {
        localStorage.setItem("token", Response.data.token)

        dispatch(
          setToken(Response.data.token)
        )
        navigate("/task")
      }
    } catch (errors: any) {
      console.log(errors.message)
    }
  }
  return (
    <>
      <div className='flex flex-col gap-4 justify-center items-center min-h-screen'>
        <div className='w-96 border border-black rounded-3xl p-6'>
          <form className='flex flex-col gap-4' onSubmit={handleSubmit(onSubmit)}>


            <input className=" border border-gray-300 rounded-md p-3" {...register('email', {
              required: "Email is required", pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email address"
              }
            })} placeholder='Email Id' />
            {errors.email && <span className='text-red-500 font-medium'>Enter a valid Email</span>}
            <input className=' border border-gray-300 rounded-md p-3' type='password'{...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters"
              }
            })} placeholder='Password' />
            {errors.password && <span className='text-red-500 font-medium'> Enter the correct password</span>}
            <button className='bg-gray-900 text-white rounded-4xl h-10 hover:-translate-y-0.5' type="submit" disabled={isSubmitting}>
              {isSubmitting ? "logging in" : "log in"}
            </button>
          </form>

        </div>
        <button
          onClick={() => navigate("/register")}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-200 shadow-sm"
        >
          Go to Register
        </button>
      </div>
    </>
  );
}

export default Login