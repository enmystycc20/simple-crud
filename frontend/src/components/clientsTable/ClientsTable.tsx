import { Button } from '../ui/button'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Clients } from './Clients'

const ClientsTable = () => {

  return (
    <>
      <Table>
        <TableCaption></TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[20px]">id</TableHead>
            <TableHead>name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Job</TableHead>
            <TableHead>Rate</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className='text-center'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Clients.map((client) => (
            <TableRow>
            <TableCell className="font-medium">{client.id}</TableCell>
            <TableCell>{client.name}</TableCell>
            <TableCell>{client.email}</TableCell>
            <TableCell>{client.job}</TableCell>
            <TableCell>{client.rate}</TableCell>
            <TableCell>{client.isActive }</TableCell>
            <TableCell className='center gap-4'>
              <Button variant="reverse" className='bg-teal-500'>Update</Button>
              <Button variant="reverse" className='bg-red-400'>Delete</Button>
            </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}

export default ClientsTable