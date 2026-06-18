import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<registerData>();

  type registerData = {
    email: string;
    password: string;
    role: String
  }
  const onSubmit = async (data: registerData) => {
    try {
      const Response = await axios.post("http://127.0.0.1:3000/register", data);

      console.log(Response.data.message);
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
            <select {...register("role")}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            <button className='bg-gray-900 text-white rounded-4xl h-10 hover:-translate-y-0.5' type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Loading" : "Register"}
            </button>
          </form>

        </div>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-200 shadow-sm"
        >
          Go to Login
        </button>
      </div>
    </>
  );
}

export default Register

/*
  import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { Picker } from "@react-native-picker/picker";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";

type RegisterData = {
  email: string;
  password: string;
  role: string;
};

export default function Register() {
  const navigation = useNavigation<any>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>({
    defaultValues: {
      email: "",
      password: "",
      role: "user",
    },
  });

  const onSubmit = async (data: RegisterData) => {
    try {
      const response = await axios.post(
        "http://YOUR_IP:3000/register",
        data
      );

      console.log(response.data.message);

      // Navigate to Login after successful registration
      navigation.navigate("Login");
    } catch (err: any) {
      console.log(err.message);
    }
  };

  return (
    <View className="flex-1 justify-center items-center bg-white px-5">
      <View className="w-full max-w-sm border border-gray-300 rounded-3xl p-6">

        <Controller
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email",
            },
          }}
          render={({ field: { value, onChange } }) => (
            <TextInput
              placeholder="Email"
              value={value}
              onChangeText={onChange}
              autoCapitalize="none"
              keyboardType="email-address"
              className="border border-gray-300 rounded-lg p-3 mb-2"
            />
          )}
        />
        {errors.email && (
          <Text className="text-red-500 mb-2">
            {errors.email.message}
          </Text>
        )}

        <Controller
          control={control}
          name="password"
          rules={{
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          }}
          render={({ field: { value, onChange } }) => (
            <TextInput
              placeholder="Password"
              secureTextEntry
              value={value}
              onChangeText={onChange}
              className="border border-gray-300 rounded-lg p-3 mb-2"
            />
          )}
        />
        {errors.password && (
          <Text className="text-red-500 mb-2">
            {errors.password.message}
          </Text>
        )}

        <Controller
          control={control}
          name="role"
          render={({ field: { value, onChange } }) => (
            <View className="border border-gray-300 rounded-lg mb-4">
              <Picker
                selectedValue={value}
                onValueChange={onChange}
              >
                <Picker.Item label="User" value="user" />
                <Picker.Item label="Admin" value="admin" />
              </Picker>
            </View>
          )}
        />

        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          className="bg-black rounded-full p-4"
        >
          <Text className="text-white text-center font-semibold">
            {isSubmitting ? "Loading..." : "Register"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate("Login")}
        className="bg-indigo-600 rounded-xl px-5 py-3 mt-6"
      >
        <Text className="text-white font-semibold">
          Go to Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}
  */
