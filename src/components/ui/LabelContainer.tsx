import { View } from './view'
import React from 'react'
import { Text } from './text'
import { StyleProp, TextStyle } from 'react-native'

type Props = {
    label : string,
    value : string,
    labelStyle? : StyleProp <TextStyle> | undefined,
    valueStyle? : StyleProp <TextStyle> | undefined
}

const LabelContainer = ({label,value,labelStyle,valueStyle}:Props) => {
  return (
    <View style={{gap:5}}>
      <Text style={[{fontSize:14, color:"#7a7a7c"},labelStyle]}>{label}</Text>
      <Text style={[{fontSize:18, color:"#ffffff"},valueStyle]}>{value}</Text>
    </View>
  )
}

export default LabelContainer