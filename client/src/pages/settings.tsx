import React from "react";
import MainLayout from "@/components/layout/main-layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import {
  User,
  Building,
  Bell,
  Shield,
  CreditCard,
  Mail,
  Smartphone,
  Globe,
  PlusCircle,
  Trash2,
  Save,
  UserPlus,
} from "lucide-react";

export default function Settings() {
  const { toast } = useToast();
  
  const handleSave = (section: string) => {
    toast({
      title: "Settings saved",
      description: `Your ${section} settings have been saved successfully.`,
      variant: "default",
    });
  };
  
  return (
    <MainLayout title="Settings" subtitle="Manage your sports center settings and preferences">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-9">
          <Tabs defaultValue="general" className="w-full mb-6">
            <TabsList className="mb-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
            
            <TabsContent value="general" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Sports Center Information</CardTitle>
                  <CardDescription>Update your sports center details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="center-name">Center Name</Label>
                      <Input id="center-name" defaultValue="Pulse Athletics Center" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input id="website" defaultValue="https://pulseathletics.com" />
                    </div>
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" defaultValue="info@pulseathletics.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" defaultValue="+1 (555) 123-4567" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="123 Sports Avenue" />
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" defaultValue="Sportsville" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" defaultValue="California" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input id="zip" defaultValue="90210" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Input id="description" defaultValue="A premier sports center providing top-quality training and facilities for athletes of all ages and skill levels." />
                  </div>
                </CardContent>
                <CardFooter className="justify-end space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <GradientButton
                    gradientFrom="from-primary-500"
                    gradientTo="to-primary-700"
                    onClick={() => handleSave("general")}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </GradientButton>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="profile" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Settings</CardTitle>
                  <CardDescription>Manage your profile information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-2xl font-bold">
                      AD
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-medium">Admin User</h3>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Upload New
                        </Button>
                        <Button variant="ghost" size="sm">
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" defaultValue="Admin" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" defaultValue="User" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="display-name">Display Name</Label>
                    <Input id="display-name" defaultValue="Admin User" />
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="user-email">Email</Label>
                      <Input id="user-email" defaultValue="admin@pulseathletics.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="user-phone">Phone</Label>
                      <Input id="user-phone" defaultValue="+1 (555) 987-6543" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Input id="bio" defaultValue="Sports administrator with 10+ years of experience in athletic program management." />
                  </div>
                </CardContent>
                <CardFooter className="justify-end space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <GradientButton
                    gradientFrom="from-primary-500"
                    gradientTo="to-primary-700"
                    onClick={() => handleSave("profile")}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Profile
                  </GradientButton>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="billing" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Billing and Payments</CardTitle>
                  <CardDescription>Manage your payment settings and billing methods</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Payment Methods</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg border border-primary-100 bg-gradient-to-r from-primary-50 to-white">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-md bg-white border border-slate-200 p-2 flex items-center justify-center">
                            <CreditCard className="h-6 w-6 text-primary-700" />
                          </div>
                          <div>
                            <div className="font-medium">Visa ending in 4242</div>
                            <div className="text-sm text-slate-500">Expires 04/2025</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
                            Default
                          </div>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-md bg-white border border-slate-200 p-2 flex items-center justify-center">
                            <CreditCard className="h-6 w-6 text-slate-500" />
                          </div>
                          <div>
                            <div className="font-medium">Mastercard ending in 8888</div>
                            <div className="text-sm text-slate-500">Expires 09/2024</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            Set as default
                          </Button>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                      
                      <Button variant="outline" className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Payment Method
                      </Button>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Billing Information</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="billing-name">Billing Name</Label>
                        <Input id="billing-name" defaultValue="Pulse Athletics Center" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tax-id">Tax ID / VAT Number</Label>
                        <Input id="tax-id" defaultValue="US123456789" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="billing-email">Billing Email</Label>
                      <Input id="billing-email" defaultValue="billing@pulseathletics.com" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="billing-address">Billing Address</Label>
                      <Input id="billing-address" defaultValue="123 Sports Avenue, Sportsville, CA 90210" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-end space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <GradientButton
                    gradientFrom="from-primary-500"
                    gradientTo="to-primary-700"
                    onClick={() => handleSave("billing")}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Billing Info
                  </GradientButton>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="notifications" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Control how you receive notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Email Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">New Registrations</h4>
                          <p className="text-sm text-slate-500">Receive an email when a new student registers</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Payment Confirmations</h4>
                          <p className="text-sm text-slate-500">Receive an email when a payment is processed</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Upcoming Class Reminders</h4>
                          <p className="text-sm text-slate-500">Receive reminders about upcoming classes</p>
                        </div>
                        <Switch />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Marketing and Newsletters</h4>
                          <p className="text-sm text-slate-500">Receive emails about promotions and news</p>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">SMS Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Payment Reminders</h4>
                          <p className="text-sm text-slate-500">Receive SMS reminders for due payments</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Class Cancellations</h4>
                          <p className="text-sm text-slate-500">Receive SMS notifications about class cancellations</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="notification-email">Notification Email</Label>
                    <Input id="notification-email" defaultValue="notifications@pulseathletics.com" />
                  </div>
                </CardContent>
                <CardFooter className="justify-end space-x-2">
                  <Button variant="outline">Reset to Default</Button>
                  <GradientButton
                    gradientFrom="from-primary-500"
                    gradientTo="to-primary-700"
                    onClick={() => handleSave("notifications")}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Preferences
                  </GradientButton>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="security" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage your account security and permissions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Password</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                      </div>
                      <div></div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" type="password" />
                      </div>
                    </div>
                    
                    <Button variant="outline">
                      <Shield className="mr-2 h-4 w-4" />
                      Change Password
                    </Button>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Two-Factor Authentication</h3>
                    <p className="text-sm text-slate-500">
                      Add an extra layer of security to your account by enabling two-factor authentication.
                    </p>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline">
                        <Shield className="mr-2 h-4 w-4" />
                        Enable Two-Factor Authentication
                      </Button>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Account Access</h3>
                    <p className="text-sm text-slate-500">
                      Manage staff access to the sports center registration system.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                            <User className="h-6 w-6 text-primary-700" />
                          </div>
                          <div>
                            <div className="font-medium">Admin User</div>
                            <div className="text-sm text-slate-500">admin@pulseathletics.com</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
                            Administrator
                          </div>
                          <Button variant="ghost" size="sm">
                            Manage
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                            <User className="h-6 w-6 text-slate-500" />
                          </div>
                          <div>
                            <div className="font-medium">Coach User</div>
                            <div className="text-sm text-slate-500">coach@pulseathletics.com</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                            Coach
                          </div>
                          <Button variant="ghost" size="sm">
                            Manage
                          </Button>
                        </div>
                      </div>
                      
                      <Button variant="outline" className="w-full">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add New Staff Member
                      </Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-end space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <GradientButton
                    gradientFrom="from-primary-500"
                    gradientTo="to-primary-700"
                    onClick={() => handleSave("security")}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Security Settings
                  </GradientButton>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <Card>
            <CardHeader className="bg-gradient-to-r from-primary-50 to-white pb-3">
              <CardTitle className="text-lg">Center Profile</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="w-full aspect-square rounded-md bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mb-4">
                <Building className="h-16 w-16 text-white opacity-75" />
              </div>
              <h3 className="font-medium text-center">Pulse Athletics Center</h3>
              <p className="text-sm text-slate-500 text-center mt-1">Premier sports training facility</p>
              
              <div className="mt-4 space-y-3">
                <div className="flex items-center text-sm">
                  <Mail className="h-4 w-4 mr-2 text-slate-500" />
                  <span>info@pulseathletics.com</span>
                </div>
                <div className="flex items-center text-sm">
                  <Smartphone className="h-4 w-4 mr-2 text-slate-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-sm">
                  <Globe className="h-4 w-4 mr-2 text-slate-500" />
                  <span>pulseathletics.com</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View Public Profile
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions for your account</CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 rounded-md bg-red-50 border border-red-100">
                <h4 className="font-medium text-red-800">Delete Data</h4>
                <p className="text-sm text-red-600 mt-1">This will permanently delete all registration data.</p>
                <Button variant="outline" className="mt-3 w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete All Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}