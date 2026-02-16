import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Button from "@/components/ui/button";
import InputField from "@/components/ui/input";
import Link from "@/components/ui/Link";
import CustomCheckbox from "@/components/ui/checkbox";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log({ email, password, rememberMe });
      setLoading(false);
    }, 1000);
  };

  return (
    <Box className="flex justify-center items-center min-h-screen bg-gray-50">
      <Box className="w-full max-w-md p-6 bg-white rounded-xl shadow-md">
        <Typography variant="h4" className="text-center font-semibold mb-6">
          Login
        </Typography>

        <Box component="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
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

          <Box className="flex items-center justify-between mt-2">
            <Box className="flex items-center gap-1">
              <CustomCheckbox
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              <Typography variant="body2">Remember me</Typography>
            </Box>

            <Link to="/forgot-password" className="text-sm text-primary">
              Forgot Password?
            </Link>
          </Box>

          <Button type="submit" loading={loading}>
            Login
          </Button>
        </Box>

        <Typography variant="body2" className="text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-primary font-semibold">
            Sign Up
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;
