import { Badge } from '../ui/badge'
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
            <TableHead className="w-[20px]">Id</TableHead>
            <TableHead className='text-center'>Name</TableHead>
            <TableHead className='text-center'>Email</TableHead>
            <TableHead className='text-center'>Job</TableHead>
            <TableHead className='text-center'>Rate</TableHead>
            <TableHead className='text-center'>Status</TableHead>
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
            <TableCell>{client.isActive === true ? 
              <Badge className='bg-green-300 w-17'>Active</Badge> : 
              <Badge className='bg-red-500 text-white w-17'>Inactive</Badge>
            }</TableCell>
            <TableCell className='center gap-4'>
              <Button variant="reverse" className='bg-teal-500'>Update</Button>
              <Button variant="reverse" className='bg-rose-400'>Delete</Button>
            </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}

export default ClientsTable