
import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from "@/components/ui/avatar";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  Loader2, 
  Upload, 
  User, 
  Settings, 
  Bell, 
  Lock,
  Building 
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";

// Form schema
const profileFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  bio: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

// Farm schema
const farmFormSchema = z.object({
  farmName: z.string().min(2, "Farm name must be at least 2 characters"),
  location: z.string().min(2, "Location must be at least 2 characters"),
  size: z.string().min(1, "Farm size is required"),
  cropTypes: z.string().optional(),
});

type FarmFormValues = z.infer<typeof farmFormSchema>;

// Sensor equipment data
const sensorEquipment = [
  { id: 1, name: "Soil Moisture Sensor", model: "SM100", status: "Active", lastCalibration: "2023-03-15" },
  { id: 2, name: "Temperature Sensor", model: "TS200", status: "Active", lastCalibration: "2023-02-10" },
  { id: 3, name: "pH Meter", model: "pH Pro", status: "Inactive", lastCalibration: "2023-01-05" },
  { id: 4, name: "Light Sensor", model: "LS50", status: "Active", lastCalibration: "2023-04-20" },
  { id: 5, name: "Weather Station", model: "WS1000", status: "Active", lastCalibration: "2023-03-28" },
];

export default function Profile() {
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();
  
  // Initialize profile form
  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: "John Farmer",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
      company: "Green Fields Farm",
      bio: "Experienced farmer with 10+ years specializing in sustainable agriculture and crop rotation techniques.",
    },
  });
  
  // Initialize farm form
  const farmForm = useForm<FarmFormValues>({
    resolver: zodResolver(farmFormSchema),
    defaultValues: {
      farmName: "Green Fields Farm",
      location: "Midwest Region, USA",
      size: "350",
      cropTypes: "Corn, Wheat, Soybeans",
    },
  });
  
  // Handle profile form submission
  const onProfileSubmit = (data: ProfileFormValues) => {
    setIsUpdating(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Profile data:", data);
      setIsUpdating(false);
      toast({
        title: "Profile updated",
        description: "Your profile information has been updated successfully.",
      });
    }, 1000);
  };
  
  // Handle farm form submission
  const onFarmSubmit = (data: FarmFormValues) => {
    setIsUpdating(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Farm data:", data);
      setIsUpdating(false);
      toast({
        title: "Farm details updated",
        description: "Your farm information has been updated successfully.",
      });
    }, 1000);
  };

  return (
    <PageLayout title="Profile">
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-xl bg-primary-green text-white">JF</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">John Farmer</h2>
              <p className="text-muted-foreground">Owner at Green Fields Farm</p>
              <div className="flex items-center mt-2 text-sm text-muted-foreground">
                <Building className="h-4 w-4 mr-1" />
                <span>Midwest Region, USA</span>
              </div>
            </div>
            <Button className="md:self-start">
              <Upload className="h-4 w-4 mr-2" />
              Change Picture
            </Button>
          </div>
        </div>
        
        {/* Profile Tabs */}
        <Tabs defaultValue="personal">
          <TabsList className="grid grid-cols-3 w-full max-w-md">
            <TabsTrigger value="personal">
              <User className="h-4 w-4 mr-2" />
              Personal
            </TabsTrigger>
            <TabsTrigger value="farm">
              <Building className="h-4 w-4 mr-2" />
              Farm
            </TabsTrigger>
            <TabsTrigger value="equipment">
              <Settings className="h-4 w-4 mr-2" />
              Equipment
            </TabsTrigger>
          </TabsList>
          
          {/* Personal Info Tab */}
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Update your personal details and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...profileForm}>
                  <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={profileForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={profileForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input {...field} type="email" />
                            </FormControl>
                            <FormDescription>
                              This email will be used for notifications
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={profileForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={profileForm.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company/Farm Name</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={profileForm.control}
                      name="bio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bio</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="Tell us about yourself"
                              className="resize-none"
                              rows={4}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline">
                        Cancel
                      </Button>
                      <Button type="submit" disabled={isUpdating}>
                        {isUpdating ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Updating...
                          </>
                        ) : (
                          "Update Profile"
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Security</CardTitle>
                  <CardDescription>Manage your account security settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <div className="flex items-start space-x-3">
                      <Lock className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <h4 className="font-medium">Password</h4>
                        <p className="text-sm text-muted-foreground">Last changed 3 months ago</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center py-2">
                    <div className="flex items-start space-x-3">
                      <Bell className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <h4 className="font-medium">Two-Factor Authentication</h4>
                        <p className="text-sm text-muted-foreground">Enhance your account security</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Enable</Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Manage how you receive notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <h4 className="font-medium">Email Notifications</h4>
                      <p className="text-sm text-muted-foreground">Receive updates via email</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <h4 className="font-medium">Mobile Notifications</h4>
                      <p className="text-sm text-muted-foreground">Push notifications to your device</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Farm Details Tab */}
          <TabsContent value="farm">
            <Card>
              <CardHeader>
                <CardTitle>Farm Details</CardTitle>
                <CardDescription>
                  Manage information about your farm and crops
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...farmForm}>
                  <form onSubmit={farmForm.handleSubmit(onFarmSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={farmForm.control}
                        name="farmName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Farm Name</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={farmForm.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Farm Location</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={farmForm.control}
                        name="size"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Farm Size (acres)</FormLabel>
                            <FormControl>
                              <Input {...field} type="number" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={farmForm.control}
                        name="cropTypes"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Primary Crops</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="e.g. Corn, Wheat, Soybeans" />
                            </FormControl>
                            <FormDescription>
                              Separate multiple crops with commas
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline">
                        Cancel
                      </Button>
                      <Button type="submit" disabled={isUpdating}>
                        {isUpdating ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Updating...
                          </>
                        ) : (
                          "Update Farm"
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Field Usage</CardTitle>
                  <CardDescription>Current field allocation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Corn</span>
                        <span className="text-sm text-muted-foreground">40%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-primary-green h-full rounded-full" style={{ width: "40%" }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Wheat</span>
                        <span className="text-sm text-muted-foreground">30%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: "30%" }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Soybeans</span>
                        <span className="text-sm text-muted-foreground">20%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full rounded-full" style={{ width: "20%" }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Fallow</span>
                        <span className="text-sm text-muted-foreground">10%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-gray-400 h-full rounded-full" style={{ width: "10%" }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="outline" size="sm" className="w-full">
                    Manage Fields
                  </Button>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Farm Analytics</CardTitle>
                  <CardDescription>Yearly productivity metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between py-2">
                      <div>
                        <h4 className="font-medium">Average Crop Yield</h4>
                        <p className="text-sm text-muted-foreground">Across all fields</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">184 bu/acre</p>
                        <p className="text-xs text-green-600">+12% from last year</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex justify-between py-2">
                      <div>
                        <h4 className="font-medium">Water Usage</h4>
                        <p className="text-sm text-muted-foreground">Annual consumption</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">1.2M gallons</p>
                        <p className="text-xs text-green-600">-8% from last year</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="outline" size="sm" className="w-full">
                    View Full Report
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>
          
          {/* Equipment Tab */}
          <TabsContent value="equipment">
            <Card>
              <CardHeader>
                <CardTitle>Sensor Equipment</CardTitle>
                <CardDescription>
                  Manage your connected sensors and devices
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Model</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Calibration</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sensorEquipment.map((sensor) => (
                        <TableRow key={sensor.id}>
                          <TableCell className="font-medium">{sensor.name}</TableCell>
                          <TableCell>{sensor.model}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              sensor.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                            }`}>
                              {sensor.status}
                            </span>
                          </TableCell>
                          <TableCell>{sensor.lastCalibration}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              Manage
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">
                  Manage All Devices
                </Button>
                <Button>
                  Add New Sensor
                </Button>
              </CardFooter>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Maintenance Schedule</CardTitle>
                <CardDescription>
                  Upcoming maintenance for your equipment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-100 rounded-lg">
                    <div>
                      <h4 className="font-medium">pH Meter Calibration</h4>
                      <p className="text-sm text-muted-foreground">Due in 3 days</p>
                    </div>
                    <Button variant="outline" size="sm">Schedule</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Weather Station Check</h4>
                      <p className="text-sm text-muted-foreground">Due in 2 weeks</p>
                    </div>
                    <Button variant="outline" size="sm">Schedule</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Soil Moisture Sensor Replacement</h4>
                      <p className="text-sm text-muted-foreground">Due in 3 months</p>
                    </div>
                    <Button variant="outline" size="sm">Schedule</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}
