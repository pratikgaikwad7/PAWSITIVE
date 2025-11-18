import { Avatar, Box, Flex, Image, Text } from "@chakra-ui/react"
import { BsThreeDots } from "react-icons/bs"
import { Link } from "react-router-dom"
import Actions from "./Actions"
import { useState } from "react"



const UserPost = ( { postImg, postTitle, likes, replies}) => {
  const [liked, setLiked] = useState(false);
  return (
    <Link to={"/tommy/post/1"}>
        <Flex gap={3} mb={4} py={5}>
            <Flex flexDirection={"column"} alignItems={"center"}>
                <Avatar size={"md"} name="tommy" src="/po.jpg"/>
                <Box w="1px" h={"full"} bg='gray.light' my={2} ></Box>
                <Box position={'relative'} w={'full'}>
                  <Avatar
                  size={'xs'}
                  name="ron"
                  src="https://t4.ftcdn.net/jpg/00/97/58/97/360_F_97589769_t45CqXyzjz0KXwoBZT9PRaWGHRk5hQqQ.jpg"
                  position={'absolute'}
                  top={"0px"}
                  left={"15px"}
                  padding={"2px"}
                  />

                  <Avatar
                  size={'xs'}
                  name="leo"
                  src="https://d3544la1u8djza.cloudfront.net/APHI/Blog/2021/07-06/small+white+fluffy+dog+smiling+at+the+camera+in+close-up-min.jpg"
                  position={'absolute'}
                  bottom={"0px"}
                  right={"-5px"}
                  padding={"2px"}
                  />

                  <Avatar
                  size={'xs'}
                  name="tyson"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4ON2HrWrQPstoBHeN0wEdQEDLX1qEIc4F-QirV-mbe50mzNDgDOi4U7kuBwXUoni1Yl8&usqp=CAU"
                  position={'absolute'}
                  bottom={"0px"}
                  left={"4px"}
                  padding={"2px"}
                  />
                </Box>
                
            </Flex>
            <Flex flex={1} flexDirection={'column'} gap={2}>
              <Flex justifyContent={'space-between'} w={'full'}>
                <Flex w={'full'} alignItems={'center'}>
                  <Text fontSize={'small'} fontWeight={'bold'} > Tommy</Text>
                  <Image src="/verified.png" w={4} h={4} ml={1}/>
                </Flex>
                <Flex gap={4} alignItems={'center'} >
                  <Text fontStyle={'sm'} color={'gray.light'} >1d</Text>
                  <BsThreeDots />

                </Flex>
              </Flex>
              <Text fontSize={'sm'}>{postTitle}</Text>
              {postImg &&(
                <Box borderRadius={6} overflow={'hidden'} border={'1px solid'} borderColor={'gray.light'}>
                <Image src={postImg} w={'full'}/>
              </Box>
              )}
              
              <Flex gap={3} my={1}>
                <Actions liked={liked} setLiked={setLiked}/>
              </Flex>
              <Flex gap={2} alignItems={'center'}>
              <Text color={'gray.light'} fontSize={'small'} >{likes} likes</Text>
                <Text color={'gray.light'} fontSize={'small'} >{replies} replies</Text>
                
               

              </Flex>
            </Flex>
        </Flex>
    </Link>
  )
}

export default UserPost