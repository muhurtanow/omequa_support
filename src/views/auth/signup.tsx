import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Button from "@/components/ui/button";
import InputField from "@/components/ui/input";
import Link from "@/components/ui/Link";

const Signup: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      console.log({ name, email, password });
      setLoading(false);
    }, 1000);
  };

  return (
    <Box className="flex justify-center items-center min-h-screen bg-gray-50">
      <Box className="w-full max-w-md p-6 bg-white rounded-xl shadow-md">
        <Typography variant="h4" className="text-center font-semibold mb-6">
          Sign Up
        </Typography>

        <Box component="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputField
            label="Full Name"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <InputField
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputField
            label="Password"
            placeholder="Enter your password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button type="submit" loading={loading}>
            Sign Up
          </Button>
        </Box>

        <Typography variant="body2" className="text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-semibold">
            Login
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Signup;
