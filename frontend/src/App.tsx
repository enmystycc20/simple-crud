import ClientsTable from "./components/clientsTable/ClientsTable"
import Navbar from "./components/Navbar"

function App() {
  return (
    <>
      <div>
        <Navbar />
        <div className="center pt-30 mx-10">
          <ClientsTable />
        </div>
      </div>
    </>
  )
}

export default App
