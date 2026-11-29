
import React, {useState} from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type User = {
  fullName: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
};

// REUSABLE INPUT COMPONENT
type InputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
};

const CustomInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputProps) => (
  <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#777777"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      autoCapitalize="none"
      autoCorrect={false}
    />
  </View>
);

// REUSABLE BUTTON COMPONENT
type ButtonProps = {
  title: string;
  onPress: () => void;
};

const CustomButton = ({title, onPress}: ButtonProps) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

// MAIN APP
const App = () => {
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');

  const [users, setUsers] = useState<User[]>([]);

  // Signup states
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // SIGNUP FUNCTION
  const handleSignup = () => {
    const email = signupEmail.trim().toLowerCase();

    if (
      !fullName.trim() ||
      !email ||
      !dob.trim() ||
      !phone.trim() ||
      !signupPassword
    ) {
      Alert.alert('Error', 'Please fill all fields.');
      return;
    }

    if (users.some(user => user.email === email)) {
      Alert.alert('Error', 'Email already registered.');
      return;
    }

    const newUser: User = {
      fullName: fullName.trim(),
      email,
      dob: dob.trim(),
      phone: phone.trim(),
      password: signupPassword,
    };

    setUsers(previousUsers => [...previousUsers, newUser]);

    setLoginEmail(email);
    setLoginPassword('');

    setFullName('');
    setSignupEmail('');
    setDob('');
    setPhone('');
    setSignupPassword('');

    Alert.alert(
      'Registration Successful',
      'Your account has been created. Please login.',
      [{text: 'OK', onPress: () => setScreen('login')}],
    );
  };

  // LOGIN FUNCTION
  const handleLogin = () => {
    const email = loginEmail.trim().toLowerCase();

    if (!email || !loginPassword) {
      Alert.alert('Error', 'Please enter email and password.');
      return;
    }

    const foundUser = users.find(
      user =>
        user.email === email &&
        user.password === loginPassword,
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled">

        {screen === 'signup' ? (

          // SIGN UP SCREEN
          <View style={styles.signupPage}>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => Alert.alert('Sign Up', 'Create your account.')}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>

            <Text style={styles.signupTitle}>Sign up</Text>

            <Text style={styles.subtitle}>
              Create an account to continue!
            </Text>

            <CustomInput
              label="Full Name"
              placeholder="Enter your full name"
              value={fullName}
              onChangeText={setFullName}
            />

            <CustomInput
              label="Email"
              placeholder="Enter your email"
              value={signupEmail}
              onChangeText={setSignupEmail}
              keyboardType="email-address"
            />

            <CustomInput
              label="Birth of Date"
              placeholder="DD/MM/YYYY"
              value={dob}
              onChangeText={setDob}
            />

            <CustomInput
              label="Phone Number"
              placeholder="Enter your phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <CustomInput
              label="Set Password"
              placeholder="Enter your password"
              value={signupPassword}
              onChangeText={setSignupPassword}
              secureTextEntry
            />

            <CustomButton
              title="Register"
              onPress={handleSignup}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Already have an account?
              </Text>

              <TouchableOpacity onPress={() => setScreen('login')}>
                <Text style={styles.link}> Login</Text>
              </TouchableOpacity>
            </View>
          </View>

        ) : (

          // LOGIN SCREEN
          <View style={styles.loginPage}>

            <View style={styles.logoContainer}>
              <Text style={styles.logoIcon}>⬟</Text>
              <Text style={styles.logoText}>Logipsum</Text>
            </View>

            <Text style={styles.loginTitle}>
              Sign in to your{"\n"}Account
            </Text>

            <Text style={styles.subtitle}>
              Enter your email and password to log in
            </Text>

            <View style={styles.loginForm}>

              <CustomInput
                label="Email"
                placeholder="Enter your email"
                value={loginEmail}
                onChangeText={setLoginEmail}
                keyboardType="email-address"
              />

              <CustomInput
                label="Password"
                placeholder="Enter your password"
                value={loginPassword}
                onChangeText={setLoginPassword}
                secureTextEntry
              />

              <TouchableOpacity
                style={styles.forgotContainer}
                onPress={() =>
                  Alert.alert('Forgot Password?', 'Please contact your administrator.')
                }>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>

              <CustomButton
                title="Log in"
                onPress={handleLogin}
              />

              <View style={styles.orContainer}>
                <View style={styles.line} />
                <Text style={styles.orText}>Or</Text>
                <View style={styles.line} />
              </View>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() =>
                  Alert.alert('Google', 'Google login is not configured.')
                }>
                <Text style={styles.googleIcon}>G</Text>
                <Text style={styles.socialText}>Continue with Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() =>
                  Alert.alert('Facebook', 'Facebook login is not configured.')
                }>
                <Text style={styles.facebookIcon}>f</Text>
                <Text style={styles.socialText}>Continue with Facebook</Text>
              </TouchableOpacity>

            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Don't have an account?
              </Text>

              <TouchableOpacity onPress={() => setScreen('signup')}>
                <Text style={styles.link}> Sign Up</Text>
              </TouchableOpacity>
            </View>

          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default App;

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 20,
  },

  signupPage: {
    width: '100%',
  },

  backButton: {
    marginBottom: 22,
  },

  backArrow: {
    fontSize: 25,
    color: '#222222',
  },

  signupTitle: {
    fontSize: 27,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 7,
  },

  subtitle: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 27,
  },

  inputContainer: {
    marginBottom: 17,
  },

  label: {
    fontSize: 11,
    color: '#666666',
    marginBottom: 7,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 7,
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },

  button: {
    height: 49,
    backgroundColor: '#2865E8',
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 9,
  },

  buttonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  footerText: {
    fontSize: 11,
    color: '#777777',
  },

  link: {
    fontSize: 11,
    color: '#2865E8',
    fontWeight: '600',
  },

  // LOGIN STYLES

  loginPage: {
    width: '100%',
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },

  logoIcon: {
    fontSize: 23,
    color: '#2865E8',
    marginRight: 5,
  },

  logoText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263B83',
  },

  loginTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#171717',
    lineHeight: 35,
    marginBottom: 8,
  },

  loginForm: {
    marginTop: 28,
  },

  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -5,
    marginBottom: 15,
  },

  forgotText: {
    fontSize: 11,
    color: '#2865E8',
    fontWeight: '600',
  },

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 19,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#EAEAEA',
  },

  orText: {
    fontSize: 11,
    color: '#888888',
    marginHorizontal: 12,
  },

  socialButton: {
    height: 46,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 7,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  googleIcon: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4285F4',
    marginRight: 9,
  },

  facebookIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1877F2',
    marginRight: 9,
  },

  socialText: {
    fontSize: 12,
    color: '#333333',
    fontWeight: '500',
  },
});
