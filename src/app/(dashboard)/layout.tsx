import { Navbar1 } from "@/components/navbar1"

const dashboardLayout = ({children}: {children: React.ReactNode}) => {
  return (
    <>
    <Navbar1/>
    {children}</>
  )
}

export default dashboardLayout