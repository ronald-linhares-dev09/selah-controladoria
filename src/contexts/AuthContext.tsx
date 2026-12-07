import { createContext, useEffect, useState, useContext } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { auth_login, auth_logout, supabase_cliente } from "../lib/supabase";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";

interface AuthUser {
    email : string;
}

interface AuthContextType {
    user : AuthUser | null;
    loading : boolean;
    login : (email : string, senha :string) => Promise<void>;
    logout : () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider( {children} : {children : ReactNode}) {
    const [loading, setLoading] = useState<boolean>(true);
    const [user, setUser] = useState<AuthUser | null>(null);

    const navigate = useNavigate()

    const login = async (email : string, senha : string) => {
        try {
            await auth_login(email, senha)

        } catch (erro) {
            console.error(erro)
            toast.error(erro instanceof Error ? erro.message : "Credenciais Inválidas")
        }
    };

    useEffect(() => {
        try {
            const { data : { subscription }} = supabase_cliente.auth.onAuthStateChange( (event, session : Session | null) => {
                switch(event) {
                    case 'TOKEN_REFRESHED':
                        console.log('Token renovado')
                        break;
                    case 'SIGNED_IN' :
                        if (session && session.user.email) {
                            setUser({email : session.user.email})
                            console.log('Token renovado')
                            break
                        }
                        break;
                    case 'SIGNED_OUT' :
                        setUser(null)
                        console.log('Logout do usuário')
                        break;
                    case 'INITIAL_SESSION' :
                        setLoading(false)
                        if (session && session.user.email) {
                            setUser({email : session.user.email})
                            console.log('Sessão recuperada')
                            break
                        }
                        console.log('Não há sessão armazenada')
                        break
                }
            })
            return () => subscription.unsubscribe();
        } finally {
            setLoading(false)
        }
    }, []);

    const logout = async() => {
        try {
            await auth_logout()
        } catch (erro) {
            toast.error('Erro no logout')
            console.error(erro)
        }
        setUser(null)
        navigate("/login")
    }

    return (
        <AuthContext.Provider value={{login, logout, user, loading}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("Useauth precisa estar dentro do AuthContextProvider")
    }

    return context
}