import { Avatar, Box, Flex, Menu, MenuButton, MenuItem, MenuList, Portal, Text, useToast, VStack } from "@chakra-ui/react"
import { BsInstagram } from "react-icons/bs"
import { CgMore, CgMoreO } from "react-icons/cg"

const UserHeader = () => {
  const toast = useToast()
  const copyURL =() => {
    const currentURL = window.location.href;
    navigator.clipboard.writeText(currentURL).then(()=> {
      toast({
        title: '',
        description: "We've copied your profile link for you.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    })
  }
  return (
    <VStack gridArea={4} alignItems={"start"}>
       <Flex justifyContent={"space-between"} w={"full"}>
        <Box>
          <Text fontSize={"2xl"} mt={50} fontWeight={800}>
            TOMMY
          </Text>
          <Flex gap={2} alignItems={"center"}>
            
            <Text fontSize={"sm"}>@diveepvt</Text>
            
            
          </Flex>
        </Box>
        <Box>
            <Avatar
            name="tommy"
            src="/po.jpg"
            size={{
              base:'xl',
              md:'2xl',
            }}
            />
        </Box>
       </Flex>
       <Text mt={10}  fontWeight={700} >"🐾 Tommy's adventures with Divya 🐾 
       | Fetch enthusiast 🎾 | Treat connoisseur 🍖 | 
       Spreading love and joy, one wag at a time! ❤️🐕 #DogsofInstagram #AdventurePup"
       </Text>
      <Flex w={"full"} justifyContent={"space-between"}>
        <Flex gap={2} alignItems={"center"}>
          <Text color={"gray.light"}>1.3m followers</Text>
        </Flex>
        <Flex>
          <Box className="icon-c">
            <BsInstagram size={24} cursor={"pointer"}/>
          </Box>
          <Box className="icon-c">
          <Menu>
            <MenuButton>
            <CgMoreO size={24} cursor={"pointer"}/>
            </MenuButton>
            <Portal>
              <MenuList>
                <MenuItem onClick={copyURL}>copy link</MenuItem>
              </MenuList>
            </Portal>
          </Menu>
          </Box>
         
        </Flex>
      </Flex>
      <Flex w={"full"}>
        <Flex flex={1} borderBottom={"1.5px solid white"} justifyContent={"center"} pb={3} cursor={"pointer"}> 
        <Text>POSTS</Text>
        </Flex>
        
      </Flex>
    </VStack>
  )
}

export default UserHeader