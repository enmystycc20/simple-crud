import { SearchIcon, UserPlus} from "lucide-react"
import { Button } from "./ui/button"

const Navbar = () => {
  return (
    <>
      <div className="flex justify-between items-center h-20 bg-white pb-2 px-5 gap-5 border-b-black border-b-2 w-screen fixed">
        <img src="company.svg" alt="icon" className="h-12"/>
        <Button className="p-5 pl-3 w-100 flex justify-start" variant="neutral">
          <SearchIcon /> 
          <input className="w-full focus:outline-0"/>
        </Button>
        <Button className="p-5">
          <UserPlus />
          Add Client
        </Button>
      </div>
    </>
  )
}

export default Navbar