import { useState } from "react";
import FormInput from "../components/FormInput";

// Validation function
function validateForm(formData) {
    const errors = {};

    // Name validation
    if (!formData.name.trim()) {
        errors.name = "Name is required";
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
        errors.email = "Email is required";
    } else if (!emailPattern.test(formData.email)) {
        errors.email = "Enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
        errors.password = "Password is required";
    } else if (formData.password.length < 8) {
        errors.password = "Password must contain at least 8 characters";
    }

    // Age validation
    const age = Number(formData.age);

    if (!formData.age.trim()) {
        errors.age = "Age is required";
    } else if (!Number.isInteger(age) || age < 18 || age > 60) {
        errors.age = "Age must be between 18 and 60";
    }

    // Course validation
    if (!formData.course.trim()) {
        errors.course = "Please select a course";
    }

    return errors;
}

function Form() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
        course: "",
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear the previous error for this field
        setErrors(prev => ({
            ...prev,
            [name]: ""
        }));

        setShowDetails(false);
    }

    // Handle form submission
    function handleSubmit(e) {
        e.preventDefault();

        const validationErrors = validateForm(formData);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        console.log("Form Submitted Successfully");
        console.log(formData);

        setSubmitted(true);
    }

    // Check details before submission
    function handleCheckDetails() {
        const validationErrors = validateForm(formData);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            setShowDetails(false);
            return;
        }

        setShowDetails(true);
    }

    return (
        <div>

            <h1>Student Registration</h1>

            {submitted ? (

                <div>
                    <h2>Registration Successful!</h2>
                    <p>Your registration has been completed.</p>
                </div>

            ) : (

                <form onSubmit={handleSubmit} noValidate>

                    <FormInput
                        label="Name"
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                        required
                    />

                    <FormInput
                        label="Email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                        required
                    />

                    <FormInput
                        label="Age"
                        type="number"
                        name="age"
                        placeholder="Enter your age"
                        value={formData.age}
                        onChange={handleChange}
                        error={errors.age}
                        required
                    />

                    <FormInput
                        label="Password"
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                        required
                    />

                    <FormInput
                        label="Course"
                        type="text"
                        name="course"
                        placeholder="Enter your course"
                        value={formData.course}
                        onChange={handleChange}
                        error={errors.course}
                        required
                    />

                    <br />

                    <button
                        type="button"
                        onClick={handleCheckDetails}
                    >
                        Check Details
                    </button>

                    <button type="submit">
                        Register
                    </button>

                </form>
            )}

            {showDetails && !submitted && (

                <div>
                    <h3>Check Your Details</h3>

                    <p>Name: {formData.name}</p>
                    <p>Email: {formData.email}</p>
                    <p>Age: {formData.age}</p>
                    <p>Course: {formData.course}</p>

                </div>
            )}

        </div>
    );
}

export default Form;