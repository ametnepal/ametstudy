import { applyNowAssets } from "../assets/assets";
import Hero from "../components/Hero";
import { useState } from 'react';
import PrimaryHeading from "../components/PrimaryHeading";
import { Helmet } from "react-helmet-async";

const Apply = () => {
    const [formData, setFormData] = useState({
        // Service type
        serviceType: '',
        
        // Basic Information
        firstName: '',
        lastName: '',
        dob: '',
        gender: '',
        maritalStatus: '',
        nationality: '',
        
        // Contact Information
        email: '',
        phoneCode: '+1',
        phone: '',
        country: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        
        // Your Study Information
        courseInterest: '',
        intakeYear: '',
        intakeMonth: '',
        educationLevel: '',
        
        // Visa Information
        visaType: '',
        passportNumber: '',
        passportExpiry: '',
        visaAppliedBefore: '',
        visaRefusedBefore: '',
        
        // Work Experience
        currentEmployment: '',
        companyName: '',
        jobTitle: '',
        startDate: '',
        annualIncome: '',
        
        // Highest Education Background
        highestQualification: '',
        institutionName: '',
        countryOfStudy: '',
        yearOfCompletion: '',
        grade: '',
        
        // Test Information
        englishTest: '',
        testScore: '',
        testDate: '',
        otherTests: '',
        
        // More Information
        howDidYouHear: '',
        specialNeeds: '',
        additionalInfo: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    const countryList = [
        { name: 'India', code: '+91' },
        { name: 'Nepal', code: '+977' },
        { name: 'Bangladesh', code: '+880' },
        { name: 'Sri Lanka', code: '+94' }
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        // Required validations for each section
        if (!formData.serviceType) newErrors.serviceType = 'Please select a service type';
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';
        if (!formData.dob) newErrors.dob = 'Date of birth is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.country) newErrors.country = 'Country is required';
        if (!formData.nationality) newErrors.nationality = 'Nationality is required';
        
        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (formData.email && !emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        
        // Phone validation (8-15 digits)
        const phoneRegex = /^\d{8,15}$/;
        if (formData.phone && !phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Please enter a valid phone number (8-15 digits)';
        }
        
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateForm();
        
        if (Object.keys(validationErrors).length === 0) {
            console.log('Form submitted:', formData);
            
            setIsSubmitted(true);
            // Submit to your backend here
        } else {
            setErrors(validationErrors);
            // Scroll to first error
            const firstError = Object.keys(validationErrors)[0];
            document.querySelector(`[name="${firstError}"]`)?.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }
    };

    const FormSection = ({ title, children }) => (
        <div className="pb-8 mb-8">
            <h3 className="pb-2 mb-6 text-xl font-bold text-primary-color">
                {title}
            </h3>
            <div className="space-y-6">
                {children}
            </div>
        </div>
    );

    return (
        <>
            <Helmet>
                <title>Apply for Study Abroad | University Admissions Support</title>

                <meta
                    name="description"
                    content="Start your study abroad application for Australia and New Zealand with expert help on documentation, offers, and visa processing."
                />
            </Helmet>
            <main>
                <Hero heading={"Apply Now"} backgroundImage={applyNowAssets.apply_hero} />
            
                <section className="py-8 sm:py-12 md:py-16 bg-gray-50">
                    <div className="container max-w-full px-4 mx-auto lg:max-w-5xl sm:px-6">
                        
                        {isSubmitted && (
                            <div className="p-6 mb-6 border border-green-200 bg-green-50 rounded-xl">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-semibold text-green-800">Application Submitted!</h3>
                                        <p className="mt-1 text-green-700">Thank you for your application. We will contact you shortly.</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        <div className="p-6 bg-white rounded-sm shadow-md md:p-8">
                            <PrimaryHeading text={"Application Form"} />
                            
                            <form onSubmit={handleSubmit} className="space-y-0">
                                
                                {/* Service Type */}
                                <FormSection title="Service Type">
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                        {['Study Abroad', 'Student Visa', 'Migration'].map((service) => (
                                            <button
                                                type="button"
                                                key={service}
                                                onClick={() => setFormData({...formData, serviceType: service})}
                                                className={`p-4 rounded-sm border-2 text-sm font-medium ${formData.serviceType === service 
                                                    ? 'border-primary-color/80 bg-primary-color/5 text-primary-color' 
                                                    : 'border-gray-200 hover:border-gray-300 text-gray-700'}`}
                                            >
                                                {service}
                                            </button>
                                        ))}
                                    </div>
                                    {errors.serviceType && <p className="mt-2 text-sm text-red-600">{errors.serviceType}</p>}
                                </FormSection>
                                
                                {/* Basic Information */}
                                <FormSection title="Basic Information">
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                First Name *
                                            </label>
                                            <input type="text" name="firstName" value={formData.firstName}
                                                onChange={handleChange} required
                                                className={`w-full p-3 border rounded-sm ${errors.firstName ? 'border-red-300' : 'border-gray-300'}`} />
                                            {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Last Name *
                                            </label>
                                            <input type="text" name="lastName" value={formData.lastName}
                                                onChange={handleChange} required
                                                className={`w-full p-3 border rounded-sm ${errors.lastName ? 'border-red-300' : 'border-gray-300'}`} />
                                            {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Date of Birth *
                                            </label>
                                            <input type="date" name="dob" value={formData.dob}
                                                onChange={handleChange} required
                                                className={`w-full p-3 border rounded-sm ${errors.dob ? 'border-red-300' : 'border-gray-300'}`} />
                                            {errors.dob && <p className="mt-1 text-sm text-red-600">{errors.dob}</p>}
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Gender
                                            </label>
                                            <select name="gender" value={formData.gender} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                                <option value="Prefer not to say">Prefer not to say</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Marital Status
                                            </label>
                                            <select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Status</option>
                                                <option value="Single">Single</option>
                                                <option value="Married">Married</option>
                                                <option value="Divorced">Divorced</option>
                                                <option value="Widowed">Widowed</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Nationality *
                                            </label>
                                            <select name="nationality" value={formData.nationality} onChange={handleChange} required
                                                    className={`w-full p-3 border rounded-sm ${errors.nationality ? 'border-red-300' : 'border-gray-300'}`}>
                                                <option value="">Select Nationality</option>
                                                {countryList.map(country => (
                                                    <option key={country.name} value={country.name}>{country.name}</option>
                                                ))}
                                            </select>
                                            {errors.nationality && <p className="mt-1 text-sm text-red-600">{errors.nationality}</p>}
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* Contact Information */}
                                <FormSection title="Contact Information">
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                            <div>
                                                <label className="block mb-1 text-sm font-medium text-gray-700">
                                                    Email Address *
                                                </label>
                                                <input type="email" name="email" value={formData.email}
                                                    onChange={handleChange} required
                                                    className={`w-full p-3 border rounded-sm ${errors.email ? 'border-red-300' : 'border-gray-300'}`} />
                                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                            </div>
                                            <div className="grid grid-cols-3 gap-3">
                                                <div className="col-span-1">
                                                    <label className="block mb-1 text-sm font-medium text-gray-700">
                                                        Code
                                                    </label>
                                                    <select name="phoneCode" value={formData.phoneCode} onChange={handleChange}
                                                            className="w-full p-3 border border-gray-300 rounded-sm">
                                                        {countryList.map(country => (
                                                            <option key={country.code} value={country.code}>
                                                                {country.name} {country.code}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="col-span-2">
                                                    <label className="block mb-1 text-sm font-medium text-gray-700">
                                                        Phone Number *
                                                    </label>
                                                    <input type="tel" name="phone" value={formData.phone}
                                                        onChange={handleChange} required
                                                        className={`w-full p-3 border rounded-sm ${errors.phone ? 'border-red-300' : 'border-gray-300'}`} />
                                                    {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                            <div>
                                                <label className="block mb-1 text-sm font-medium text-gray-700">
                                                    Country of Residence *
                                                </label>
                                                <select name="country" value={formData.country} onChange={handleChange} required
                                                        className={`w-full p-3 border rounded-sm ${errors.country ? 'border-red-300' : 'border-gray-300'}`}>
                                                    <option value="">Select Country</option>
                                                    {countryList.map(country => (
                                                        <option key={country.name} value={country.name}>{country.name}</option>
                                                    ))}
                                                </select>
                                                {errors.country && <p className="mt-1 text-sm text-red-600">{errors.country}</p>}
                                            </div>
                                            <div>
                                                <label className="block mb-1 text-sm font-medium text-gray-700">
                                                    City
                                                </label>
                                                <input type="text" name="city" value={formData.city} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Address
                                            </label>
                                            <textarea name="address" value={formData.address} onChange={handleChange} rows="2"
                                                    className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* Your Study Information */}
                                <FormSection title="Your Study Information">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Course Interest
                                            </label>
                                            <input type="text" name="courseInterest" value={formData.courseInterest}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm"
                                                placeholder="e.g., Computer Science, MBA" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block mb-1 text-sm font-medium text-gray-700">
                                                    Intake Year
                                                </label>
                                                <select name="intakeYear" value={formData.intakeYear} onChange={handleChange}
                                                        className="w-full p-3 border border-gray-300 rounded-sm">
                                                    <option value="">Select Year</option>
                                                    {Array.from({length: 5}, (_, i) => new Date().getFullYear() + i).map(year => (
                                                        <option key={year} value={year}>{year}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block mb-1 text-sm font-medium text-gray-700">
                                                    Intake Month
                                                </label>
                                                <select name="intakeMonth" value={formData.intakeMonth} onChange={handleChange}
                                                        className="w-full p-3 border border-gray-300 rounded-sm">
                                                    <option value="">Select Month</option>
                                                    <option value="January">January</option>
                                                    <option value="February">February</option>
                                                    <option value="March">March</option>
                                                    <option value="July">July</option>
                                                    <option value="September">September</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Education Level
                                            </label>
                                            <select name="educationLevel" value={formData.educationLevel} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Level</option>
                                                <option value="High School">High School</option>
                                                <option value="Diploma">Diploma</option>
                                                <option value="Bachelor's Degree">Bachelor's Degree</option>
                                                <option value="Master's Degree">Master's Degree</option>
                                                <option value="PhD">PhD</option>
                                            </select>
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* Visa Information */}
                                <FormSection title="Visa Information">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Passport Number
                                            </label>
                                            <input type="text" name="passportNumber" value={formData.passportNumber}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Passport Expiry Date
                                            </label>
                                            <input type="date" name="passportExpiry" value={formData.passportExpiry}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Have you applied for a visa before?
                                            </label>
                                            <select name="visaAppliedBefore" value={formData.visaAppliedBefore} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Have you been refused a visa before?
                                            </label>
                                            <select name="visaRefusedBefore" value={formData.visaRefusedBefore} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </select>
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* Work Experience */}
                                <FormSection title="Work Experience">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Current Employment Status
                                            </label>
                                            <select name="currentEmployment" value={formData.currentEmployment} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Status</option>
                                                <option value="Employed">Employed</option>
                                                <option value="Self-Employed">Self-Employed</option>
                                                <option value="Unemployed">Unemployed</option>
                                                <option value="Student">Student</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Company Name
                                            </label>
                                            <input type="text" name="companyName" value={formData.companyName}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Job Title
                                            </label>
                                            <input type="text" name="jobTitle" value={formData.jobTitle}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Annual Income (USD)
                                            </label>
                                            <input type="number" name="annualIncome" value={formData.annualIncome}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* Highest Education Background */}
                                <FormSection title="Highest Education Background">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Highest Qualification
                                            </label>
                                            <select name="highestQualification" value={formData.highestQualification} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Qualification</option>
                                                <option value="High School">High School</option>
                                                <option value="Diploma">Diploma</option>
                                                <option value="Bachelor's Degree">Bachelor's Degree</option>
                                                <option value="Master's Degree">Master's Degree</option>
                                                <option value="PhD">PhD</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Institution Name
                                            </label>
                                            <input type="text" name="institutionName" value={formData.institutionName}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Country of Study
                                            </label>
                                            <select name="countryOfStudy" value={formData.countryOfStudy} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Country</option>
                                                {countryList.map(country => (
                                                    <option key={country.name} value={country.name}>{country.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Year of Completion
                                            </label>
                                            <input type="number" name="yearOfCompletion" value={formData.yearOfCompletion}
                                                onChange={handleChange} min="1950" max="2026"
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* Test Information */}
                                <FormSection title="Test Information">
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                English Test Taken
                                            </label>
                                            <select name="englishTest" value={formData.englishTest} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Test</option>
                                                <option value="IELTS">IELTS</option>
                                                <option value="TOEFL">TOEFL</option>
                                                <option value="PTE">PTE</option>
                                                <option value="Duolingo">Duolingo</option>
                                                <option value="None">None</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Test Score
                                            </label>
                                            <input type="text" name="testScore" value={formData.testScore}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm"
                                                placeholder="e.g., 7.5, 105" />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Test Date
                                            </label>
                                            <input type="date" name="testDate" value={formData.testDate}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* More Information */}
                                <FormSection title="More Information">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                How did you hear about us?
                                            </label>
                                            <select name="howDidYouHear" value={formData.howDidYouHear} onChange={handleChange}
                                                    className="w-full p-3 border border-gray-300 rounded-sm">
                                                <option value="">Select Option</option>
                                                <option value="Google Search">Google Search</option>
                                                <option value="Social Media">Social Media</option>
                                                <option value="Friend/Family">Friend/Family</option>
                                                <option value="Education Fair">Education Fair</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Any special needs or requirements?
                                            </label>
                                            <textarea name="specialNeeds" value={formData.specialNeeds} onChange={handleChange} rows="2"
                                                    className="w-full p-3 border border-gray-300 rounded-sm" />
                                        </div>
                                        <div>
                                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                                Additional Information
                                            </label>
                                            <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} rows="3"
                                                    className="w-full p-3 border border-gray-300 rounded-sm"
                                                    placeholder="Any other information you'd like to share..." />
                                        </div>
                                    </div>
                                </FormSection>
                                
                                {/* Submit Button */}
                                <div className="pt-6 mt-8 border-t border-gray-200">
                                    <button type="submit"
                                            className="w-full py-4 text-lg font-semibold text-white transition-colors duration-200 rounded-sm shadow-md bg-primary-color hover:bg-primary-color/90">
                                        Submit Application
                                    </button>
                                    <p className="mt-3 text-xs text-center text-gray-500">
                                        By submitting this form, you agree to our Terms of Service and Privacy Policy.
                                    </p>
                                </div>
                            </form>
                        </div>
                        
                        <div className="mt-8 text-sm text-center text-gray-600">
                            <p>Need assistance with your application? Contact us at <a href="mailto:nepal@amet.com.au" 
                            className="font-medium text-primary-color hover:underline">nepal@amet.com.au</a></p>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default Apply;