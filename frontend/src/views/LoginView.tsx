import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { toast } from 'sonner';
import {isAxiosError} from "axios";
import ErrorMessage from "../components/ErrorMessage"
import type { TLoginFormData } from "../types/TypeRegisterView"
import api from "../config/axios"



export default function LoginView() {

    const initialValues : TLoginFormData = {
        handle: '',
        password: ''
    }

    const {register, handleSubmit, formState: {errors}} = useForm({defaultValues : initialValues})

    const handleLogin = async (formData : TLoginFormData ) => {
        try {
          const { data } = await api.post(`/auth/login`, formData)
          localStorage.setItem('AUTH_TOKEN', data)
        } catch (error) {
          if (isAxiosError(error) && error.response) {
            toast.error(error.response.data.error);
        }
      }
    }

    return (
        <>
            <h1 className=" text-4xl text-white font-bold">Iniciar Sesion</h1>
            <form 
    onSubmit={handleSubmit(handleLogin)}
    className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
    noValidate
>
    <div className="grid grid-cols-1 space-y-3">
        <label htmlFor="handle" className="text-2xl text-slate-500">Handle</label>
        <input
            id="handle"
            type="handle"
            placeholder="Handle de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("handle", {
                required: "El Handle es obligatorio",
            })}
        />
        {errors.handle && (
            <ErrorMessage>{errors.handle.message}</ErrorMessage>
        )}
    </div>
    <div className="grid grid-cols-1 space-y-3">
        <label htmlFor="password" className="text-2xl text-slate-500">Password</label>
        <input
            id="password"
            type="password"
            placeholder="Password de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("password", {
                required: "El Password es obligatorio",
            })}
        />
        {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
        )}
    </div>

    <input
        type="submit"
        className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
        value='Iniciar Sesión'
    />
    </form>
            <nav>
                <Link to="/auth/register" className=" text-center text-white underline mt-10 block">
                    Go to Register
                </Link>
            </nav>
        </>
    )
}