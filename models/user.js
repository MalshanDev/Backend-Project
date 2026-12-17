import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true //fname ekak thibiya yuthumai
    },

    lastName: {
        type: String,
        required: true //lname ekak thibiya yuthumai
    },

    email: {
        type: String,
        required: true, //email ekak thibiya yuthumai
        unique: true //email eka unique ekak wenna one, eka nisa email eka database eke thiyenawanam save wenne na
    },

    password: {
        type: String,
        required: true //password ekak thibiya yuthumai
    },

    phone: {
        type: String,
        default: "NOT GIVEN"
    },

    isBlocked: {
        type: Boolean,
        default: false //userwa block krla thiyenawada kiyala balaganna
    },
    role: {
        type: String,
        default: 'user' //userwa aduraganna

    },
    isEmailVerified: {
        type: Boolean,
        default: false //email eka verify krla thiyenawada kiyala balaganna
    },
    image: {
        type: String,
        default: null //userwa aduraganna image eke link ekk thami methanata danne, e nisa thami String ganne
    }
})

const User = mongoose.model("users", userSchema)

export default User; 