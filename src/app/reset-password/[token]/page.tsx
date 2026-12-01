import AccountForm from '@/features/auth/account-form';
export default async function Page({params}:{params:Promise<{token:string}>}){return <AccountForm mode="reset" token={(await params).token}/>;}
