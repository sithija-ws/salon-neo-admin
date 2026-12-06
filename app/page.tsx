"use client"

import { ModeToggle } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Home() {
  const [email, setEmail] = useState("")
  const [pwd, setPwd] = useState("")

  function Login(){

  }
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="absolute right-2 top-2">
        <ModeToggle/>
      
      </div>

      <Card className="w-120">
        
        <CardHeader>
          <CardTitle className="text-center"> 
            SalonNeo Admin Login
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center justify-center">
          <div className="w-100">
            <Label className="ml-1">Email</Label>
            <Input 
              className="my-2"
              type="email"
              placeholder="hello@yahoo.com"
              value={email}
              onChange={(e)=>
                {setEmail(String(e.target.value))}
              }
            />

            <Label className="ml-1">Password</Label>
            <Input 
              className="my-2"
              type="password"
              placeholder="*******"
              value={pwd}
              onChange={
                (e)=>{
                  setPwd(String(e.target.value))
                }
              }
            />
          </div>

          <div className="w-100 flex items-end justify-end">
            <Button 
              className="w-25 my-1 h-9"
              onClick={()=>{toast.success("Login Successfully!")}}
            >
              login
            </Button>
          </div>


        </CardContent>
      </Card>
    </div>
  );
}
