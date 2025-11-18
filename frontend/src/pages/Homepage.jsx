
import { Button, Flex} from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

const Homepage = () => {
  return (
   <Link to={"/tommy"}>
    <Flex justifyContent={'center'} w={'full'}>
        <Button mx={"auto"}>visit profile page</Button>
    </Flex>
   </Link>
  )
}

export default Homepage