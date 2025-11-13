import { useState } from "react";
import { useDispatch } from "react-redux";
import { RegisterUser, VerifyOTP, submitUsername } from "../../redux/slices/RegisterUserSlice";
import { Steps, Input, Button, Card, Form, message } from "antd";
import { useNavigate } from "react-router-dom";

const { Step } = Steps;

const Register = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [phone, setPhone] = useState(false);

    const [form] = Form.useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();


    // Watch current values
    // const phone = Form.useWatch("phone", form);
    const otp = Form.useWatch("otp", form);
    const username = Form.useWatch("username", form);

    const hasErrors = (names) =>
        form.getFieldsError(names).some(({ errors }) => errors.length > 0);

    // Simple guards for disabling the button per step
    const step0Invalid =
        !phone || !/^\d{10}$/.test(phone) || hasErrors(["phone"]);
    const step1Invalid =
        !otp || !/^\d{6}$/.test(otp) || hasErrors(["otp"]);
    const step2Invalid =
        !username || username.trim().length < 3 || hasErrors(["username"]);

    const handleSubmit = async () => {
        try {
            setLoading(true);

            if (currentStep === 0) {
                await form.validateFields(["phone"]);

                const res = await dispatch(RegisterUser({ phone: `+91${phone}` })); // ensure E.164 if needed
                if (res?.payload?.isSuccess) {
                    message.success("OTP sent successfully!");
                    setCurrentStep(1);
                } else {
                    form.setFields([
                        { name: "phone", errors: [res?.payload?.message || "Failed to send OTP"] },
                    ]);
                }
            } else if (currentStep === 1) {
                await form.validateFields(["otp"]);

                const res = await dispatch(VerifyOTP({ phone: `+91${phone}`, otp }));
                console.log("res for OTP Verification = ", res)
                if (res?.payload?.isSuccess) {
                    message.success("OTP verified successfully!");
                    if (res?.payload?.data?.userdata?.username) navigate("/chat");
                    else setCurrentStep(2);
                } else {
                    form.setFields([
                        { name: "otp", errors: [res?.payload?.message || "Invalid OTP"] },
                    ]);
                }
            } else if (currentStep === 2) {
                await form.validateFields(["username"]);

                const res = await dispatch(submitUsername({ phone: `+91${phone}`, username }));
                if (res?.payload?.isSuccess) {
                    message.success(`Username "${username}" registered!`);
                    navigate("/chat");

                } else {
                    form.setFields([
                        { name: "username", errors: [res?.payload?.message || "Failed to register username"] },
                    ]);
                }
            }
        } catch (e) {
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <Card className="shadow-xl rounded-2xl p-8 w-[400px]">
                <h1 className="text-2xl font-semibold text-green-600 text-center mb-6">
                    AChatApp 😊
                </h1>

                {/* <Steps current={currentStep} size="small" className="mb-6">
                    <Step title="Phone" />
                    <Step title="OTP" />
                    <Step title="Username" />
                </Steps> */}

                <Form form={form} layout="vertical" autoComplete="off">
                    {currentStep === 0 && (
                        <Form.Item
                            label="Phone Number"
                            name="phone"
                            validateTrigger="onChange"
                            rules={[
                                { required: true, message: "Phone number is required" },
                                { pattern: /^\d{10}$/, message: "Enter a 10-digit phone number" },
                            ]}
                        >
                            <Input
                                maxLength={10}
                                placeholder="Enter phone number"
                                inputMode="numeric"
                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                            />
                        </Form.Item>
                    )}

                    {currentStep === 1 && (
                        <Form.Item
                            label="OTP"
                            name="otp"
                            validateTrigger="onChange"
                            rules={[
                                { required: true, message: "OTP is required" },
                                { pattern: /^\d{6}$/, message: "OTP must be 6 digits" },
                            ]}
                        >
                            <Input
                                maxLength={6}
                                placeholder="Enter OTP"
                                inputMode="numeric"
                                onChange={(e) =>
                                    form.setFieldsValue({
                                        otp: e.target.value.replace(/\D/g, ""),
                                    })
                                }
                            />
                        </Form.Item>
                    )}

                    {currentStep === 2 && (
                        <Form.Item
                            label="Username"
                            name="username"
                            validateTrigger="onChange"
                            rules={[
                                { required: true, message: "Username is required" },
                                { min: 3, message: "Username must be at least 3 characters" },
                            ]}
                        >
                            <Input placeholder="Choose a username" />
                        </Form.Item>
                    )}

                    <Button
                        type="primary"
                        block
                        onClick={handleSubmit}
                        loading={loading}
                        className="mt-2"
                        disabled={
                            (currentStep === 0 && step0Invalid) ||
                            (currentStep === 1 && step1Invalid) ||
                            (currentStep === 2 && step2Invalid)
                        }
                    >
                        {currentStep === 0 && "Send OTP"}
                        {currentStep === 1 && "Verify OTP"}
                        {currentStep === 2 && "Submit Username"}
                    </Button>
                </Form>
            </Card>
        </div>
    );
};

export default Register;
