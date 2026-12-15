
import React from 'react';

import {
    View,
    Text,
    Image,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView
} from "react-native";

import { Ionicons } from '@expo/vector-icons';

import { Link } from 'expo-router';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignUpScreen() {

    return (
        <SafeAreaView style={styles.container}>

             {/* Lavender Background Shape */}
            <View style={styles.purpleBackground} />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >

            <Image
              source={require('../../assets/images/signup-illustration.png')}
               style={styles.illustration}
              resizeMode="contain"
            />

            <View style={styles.headingContainer}>

             <Text style={styles.heading}>
              Your journey starts here
             </Text>

             <Text style={styles.subHeading}>
              Take the first step
             </Text>

            </View>

        
            <View style={styles.inputBox}>
                 <Ionicons name="person-outline" size={22} color="#7189E8" />

                <TextInput
             placeholder="Enter your full name"
             placeholderTextColor="#999999"
             style={styles.input}
            />
            </View>
            
            <View style={styles.inputBox}>
                    <Ionicons name="mail-outline" size={22} color="#7189E8" />
             <TextInput
             placeholder="Enter your email"
             placeholderTextColor="#999999"
             keyboardType="email-address"
             autoCapitalize="none"
             style={styles.input}
            />
            </View>

            <View style={styles.inputBox}>
                 <Ionicons name="lock-closed-outline" size={22} color="#7189E8" />
             <TextInput
             placeholder="Enter your password"
             placeholderTextColor="#999999"
             secureTextEntry={true}
             style={styles.input}
            />
            </View>

            <View style={styles.inputBox}>
                 <Ionicons name="lock-closed-outline" size={22} color="#7189E8" />
             <TextInput
             placeholder="Confirm your password"
             placeholderTextColor="#999999"
             secureTextEntry={true}
             style={styles.input}
            />
           </View>

           <TouchableOpacity style={styles.signupButton}>
 
              <Text style={styles.signupButtonText}>
             Sign Up
             </Text>
            </TouchableOpacity>

            <View style={styles.loginContainer}>

          <Text style={styles.loginText}>
             Already have an account?
          </Text>

         <Link href="/login" style={styles.loginLink}>
           Login
          </Link>

            </View>

                

            </ScrollView>

        </SafeAreaView>
    );
}



const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#f8faff',
    },

    scrollContent: {
        flexGrow: 1,
        padding: 20,
        alignItems: 'center',
    },

    purpleBackground: {
        position: 'absolute',
        top: 0,
        left:0,

        width: '70%',
        height: 300,

        backgroundColor: '#B9C2F9',

        borderBottomRightRadius: 3000,
      
      
        borderBottomLeftRadius: 20,
    },

    illustration: {
      width: 300,
      height: 300,
      alignSelf: 'center',
      marginBottom: -35,
    },

    headingContainer: {
        alignItems: 'center',
        marginTop: 0,
    },

    heading: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#403b8a',
        textAlign: 'center',
    },

    subHeading: {
       fontSize: 26,
       fontWeight: 'bold',
       color: '#403b8a',
       textAlign: 'center',
       marginBottom: '10'
    },
    
    label: {
     fontSize: 15,
     fontWeight: '600',
     color: '#002387',
     marginBottom: 8,
    },

    inputBox: {
     marginTop : '10',
     height: 55,
     width: '100%',
     borderWidth: 1,
     borderColor: '#D5D7E8',
     borderRadius: 12,
     flexDirection: 'row',
     alignItems: 'center',
     paddingHorizontal: 15,
     backgroundColor: '#dee4fb',
    },

    input: {
      flex: 1,
     fontSize: 15,
     color: '#222222',
    },

    signupButton: {
     width: '100%',
     height: 55,
     backgroundColor: '#8593f3',
     borderRadius: 12,
     justifyContent: 'center',
     alignItems: 'center',
     marginTop: 10,
     marginBottom: 10,
    },

    signupButtonText: {
     color: '#FFFFFF',
     fontSize: 18,
     fontWeight: 'bold',
    },

    loginContainer: {
     flexDirection: 'row',
     justifyContent: 'center',
     alignItems: 'center',
     marginTop: 0,
    },

    loginText: {
     fontSize: 14,
     color: '#777777',
    },

    loginLink: {
     fontSize: 14,
     color: '#7189E8',
     fontWeight: 'bold',
     marginLeft: 5,
    },


});
