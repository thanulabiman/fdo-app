import { View } from './view'
import { Text } from './text'
import React, { ReactNode } from 'react'
import { useColor } from '@/hooks/useColor'

const CardContainer = ({children}:{children : ReactNode}) => {

const bg = useColor("card")
  return (
    <View
      style={{
        padding: 20,
        borderRadius: 25,
        borderColor: "#383839",
        borderWidth: 2,
        backgroundColor: bg,
        marginHorizontal: 10,
        marginTop:10,
        // marginVertical:6
      }}
    >
        {children}
    </View>
  )
}

export default CardContainer