import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "./firebase";

/**
 * Google Login using Firebase Authentication
 * @returns {Promise<Object>} User object with profile information
 */
const googleLogin = async () => {
    const provider = new GoogleAuthProvider();

    try {
        const result = await signInWithPopup(auth, provider);
        console.log("after popupresult-->", result);
        const user = result.user;


        // Get ID token for backend authentication
        const idToken = await user.getIdToken();

        // Extract user information
        const userInfo = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            emailVerified: user.emailVerified,
            idToken: idToken
        };

        console.log("Google User Login Successful:", userInfo);
        return { success: true, user: userInfo };
    } catch (err) {
        console.error("Google Login Error:", err.message);
        return { success: false, error: err.message };
    }
};

export default googleLogin;
