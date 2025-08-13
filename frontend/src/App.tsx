import ClientsTable from "./components/clientsTable/ClientsTable"
import Navbar from "./components/Navbar"
import Modal from "./components/modals/Modal"

function App() {
  return (
    <>
      <Navbar />
      <div className="w-screen center">
        <div className="center pt-30 mx-10 w-full max-w-[80%] text-center">
          <ClientsTable />
          <Modal />
        </div>
      </div>
    </>
  )
}

export default App
