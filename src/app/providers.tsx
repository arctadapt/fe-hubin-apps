'use client';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query';
import {useState,type ReactNode} from 'react';
import {SessionProvider} from '@/hooks/use-session';
export default function Providers({children}:{children:ReactNode}){const [client]=useState(()=>new QueryClient({defaultOptions:{queries:{staleTime:30000,retry:false,refetchOnWindowFocus:false}}}));return <QueryClientProvider client={client}><SessionProvider>{children}</SessionProvider></QueryClientProvider>;}
