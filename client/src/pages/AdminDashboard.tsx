import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { 
  BarChart3, 
  Users, 
  MessageSquare, 
  Upload,
  Eye,
  Trash2,
  LogOut,
  ImageIcon,
  X,
  GraduationCap,
  Briefcase,
  Edit,
  Shield,
  Brain,
  Cloud,
  Scale,
  Database,
  Network,
  Code
} from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import type { TrainingRegistration, ContactSubmission, Advertisement, Training, ItRole } from "@shared/schema";
import { insertAdvertisementSchema, insertTrainingSchema, insertItRoleSchema } from "@shared/schema";
import { z } from "zod";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const adFormSchema = insertAdvertisementSchema.omit({ imagePath: true });
const trainingFormSchema = insertTrainingSchema;
const itRoleFormSchema = insertItRoleSchema;

type AdFormValues = z.infer<typeof adFormSchema>;
type TrainingFormValues = z.infer<typeof trainingFormSchema>;
type ItRoleFormValues = z.infer<typeof itRoleFormSchema>;

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [editingTraining, setEditingTraining] = useState<Training | null>(null);
  const [editingRole, setEditingRole] = useState<ItRole | null>(null);
  
  const adForm = useForm<AdFormValues>({
    resolver: zodResolver(adFormSchema),
    defaultValues: {
      title: "",
      position: "",
      active: true,
    },
  });
  
  const trainingForm = useForm<TrainingFormValues>({
    resolver: zodResolver(trainingFormSchema),
    defaultValues: {
      icon: "Shield",
      title: "",
      description: "",
      duration: "",
      level: "Beginner",
      active: true,
    },
  });
  
  const roleForm = useForm<ItRoleFormValues>({
    resolver: zodResolver(itRoleFormSchema),
    defaultValues: {
      icon: "Briefcase",
      category: "",
      title: "",
      description: "",
      skills: [],
      active: true,
    },
  });

  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery<{ registrations: number; contacts: number; activeAds: number }>({
    queryKey: ["/api/admin/stats"],
    retry: false,
  });

  const { data: registrations = [], isLoading: registrationsLoading, error: registrationsError } = useQuery<TrainingRegistration[]>({
    queryKey: ["/api/training-registrations"],
    retry: false,
  });

  const { data: contacts = [], isLoading: contactsLoading, error: contactsError } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/contact-submissions"],
    retry: false,
  });

  const { data: ads = [], isLoading: adsLoading, error: adsError } = useQuery<Advertisement[]>({
    queryKey: ["/api/advertisements"],
    retry: false,
  });

  const { data: trainings = [], isLoading: trainingsLoading } = useQuery<Training[]>({
    queryKey: ["/api/admin/trainings"],
    retry: false,
  });

  const { data: itRoles = [], isLoading: rolesLoading } = useQuery<ItRole[]>({
    queryKey: ["/api/admin/it-roles"],
    retry: false,
  });

  // Check for authentication errors (401) and redirect to login
  useEffect(() => {
    const isUnauthorized = (err: unknown): boolean => {
      if (err && typeof err === 'object' && 'status' in err) {
        return (err as { status: number }).status === 401;
      }
      return false;
    };

    if (isUnauthorized(statsError) || isUnauthorized(registrationsError) || 
        isUnauthorized(contactsError) || isUnauthorized(adsError)) {
      setLocation("/admin");
    }
  }, [statsError, registrationsError, contactsError, adsError, setLocation]);

  // Handle other errors
  if (statsError || registrationsError || contactsError || adsError) {
    const error = statsError || registrationsError || contactsError || adsError;
    const isUnauthorized = error && typeof error === 'object' && 'status' in error && 
                           (error as { status: number }).status === 401;
    
    if (isUnauthorized) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-muted/30">
          <Card className="max-w-md w-full mx-4">
            <CardHeader>
              <CardTitle>Authentication Required</CardTitle>
              <CardDescription>
                Please log in to access the admin dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setLocation("/admin")} className="w-full">
                Go to Login
              </Button>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Card className="max-w-md w-full mx-4">
          <CardHeader>
            <CardTitle>Error Loading Dashboard</CardTitle>
            <CardDescription>
              {error instanceof Error ? error.message : "Failed to load dashboard data."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => window.location.reload()} className="w-full">
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const deleteAdMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/advertisements/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/advertisements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/public/advertisements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: "Advertisement deleted successfully" });
    },
  });

  const toggleAdMutation = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      await apiRequest("PATCH", `/api/advertisements/${id}/status`, { active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/advertisements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/public/advertisements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
    },
  });

  const createAdMutation = useMutation({
    mutationFn: async (data: AdFormValues & { file: File | null }) => {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('position', data.position);
      formData.append('active', String(data.active));
      if (data.file) {
        formData.append('image', data.file);
      }
      
      const response = await fetch('/api/advertisements', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create advertisement');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/advertisements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/public/advertisements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      adForm.reset();
      setSelectedFile(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      toast({ title: "Advertisement created successfully" });
    },
    onError: (error: Error) => {
      toast({ title: error.message || "Failed to create advertisement", variant: "destructive" });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/auth/logout", undefined);
    },
    onSuccess: () => {
      setLocation("/admin");
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({ title: "Please select an image file", variant: "destructive" });
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        toast({ title: "Image must be less than 5MB", variant: "destructive" });
        return;
      }
      
      setSelectedFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onSubmitAd = (data: AdFormValues) => {
    createAdMutation.mutate({ ...data, file: selectedFile });
  };

  // Training mutations
  const createTrainingMutation = useMutation({
    mutationFn: async (data: TrainingFormValues) => {
      await apiRequest("POST", "/api/trainings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/trainings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/trainings"] });
      trainingForm.reset();
      toast({ title: "Training created successfully" });
    },
  });

  const updateTrainingMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: TrainingFormValues }) => {
      await apiRequest("PATCH", `/api/trainings/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/trainings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/trainings"] });
      setEditingTraining(null);
      trainingForm.reset();
      toast({ title: "Training updated successfully" });
    },
  });

  const deleteTrainingMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/trainings/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/trainings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/trainings"] });
      toast({ title: "Training deleted successfully" });
    },
  });

  const toggleTrainingMutation = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      await apiRequest("PATCH", `/api/trainings/${id}`, { active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/trainings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/trainings"] });
    },
  });

  // IT Role mutations
  const createRoleMutation = useMutation({
    mutationFn: async (data: ItRoleFormValues) => {
      await apiRequest("POST", "/api/it-roles", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/it-roles"] });
      queryClient.invalidateQueries({ queryKey: ["/api/it-roles"] });
      roleForm.reset();
      toast({ title: "IT Role created successfully" });
    },
  });

  const updateRoleMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: ItRoleFormValues }) => {
      await apiRequest("PATCH", `/api/it-roles/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/it-roles"] });
      queryClient.invalidateQueries({ queryKey: ["/api/it-roles"] });
      setEditingRole(null);
      roleForm.reset();
      toast({ title: "IT Role updated successfully" });
    },
  });

  const deleteRoleMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/it-roles/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/it-roles"] });
      queryClient.invalidateQueries({ queryKey: ["/api/it-roles"] });
      toast({ title: "IT Role deleted successfully" });
    },
  });

  const toggleRoleMutation = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      await apiRequest("PATCH", `/api/it-roles/${id}`, { active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/it-roles"] });
      queryClient.invalidateQueries({ queryKey: ["/api/it-roles"] });
    },
  });

  const onSubmitTraining = (data: TrainingFormValues) => {
    if (editingTraining) {
      updateTrainingMutation.mutate({ id: editingTraining.id, data });
    } else {
      createTrainingMutation.mutate(data);
    }
  };

  const handleEditTraining = (training: Training) => {
    setEditingTraining(training);
    trainingForm.reset({
      icon: training.icon,
      title: training.title,
      description: training.description,
      duration: training.duration,
      level: training.level,
      active: training.active,
    });
  };

  const handleCancelEditTraining = () => {
    setEditingTraining(null);
    trainingForm.reset();
  };

  const onSubmitRole = (data: ItRoleFormValues) => {
    if (editingRole) {
      updateRoleMutation.mutate({ id: editingRole.id, data });
    } else {
      createRoleMutation.mutate(data);
    }
  };

  const handleEditRole = (role: ItRole) => {
    setEditingRole(role);
    roleForm.reset({
      icon: role.icon,
      category: role.category,
      title: role.title,
      description: role.description,
      skills: role.skills,
      active: role.active,
    });
  };

  const handleCancelEditRole = () => {
    setEditingRole(null);
    roleForm.reset();
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">Admin Dashboard</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">Manage your IT consulting platform</p>
            </div>
            <Button variant="outline" onClick={handleLogout} size="sm" data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="overflow-visible">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Training Registrations</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-registrations-count">{stats?.registrations ?? 0}</div>
              <p className="text-xs text-muted-foreground">Total students registered</p>
            </CardContent>
          </Card>

          <Card className="overflow-visible">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contact Submissions</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-contacts-count">{stats?.contacts ?? 0}</div>
              <p className="text-xs text-muted-foreground">Pending inquiries</p>
            </CardContent>
          </Card>

          <Card className="overflow-visible">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Advertisements</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-ads-count">{stats?.activeAds ?? 0}</div>
              <p className="text-xs text-muted-foreground">Currently running</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="registrations" data-testid="tab-registrations">Registrations</TabsTrigger>
            <TabsTrigger value="contacts" data-testid="tab-contacts">Contact Forms</TabsTrigger>
            <TabsTrigger value="ads" data-testid="tab-ads">Advertisements</TabsTrigger>
            <TabsTrigger value="trainings" data-testid="tab-trainings">Trainings</TabsTrigger>
            <TabsTrigger value="it-roles" data-testid="tab-it-roles">IT Roles</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest submissions and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">New training registration</p>
                        <p className="text-sm text-muted-foreground">John Doe - Cyber Security</p>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">2 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">New contact inquiry</p>
                        <p className="text-sm text-muted-foreground">Sarah Williams - IT Staffing</p>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">5 hours ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="registrations">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>Training Registrations</CardTitle>
                <CardDescription>Manage student registrations</CardDescription>
              </CardHeader>
              <CardContent>
                {registrationsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between border-b pb-4">
                        <div className="space-y-2 flex-1">
                          <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
                          <div className="h-3 bg-muted rounded w-1/2 animate-pulse" />
                          <div className="h-5 bg-muted rounded w-20 animate-pulse" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {registrations.slice(0, 10).map((reg) => (
                      <div key={reg.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div>
                          <p className="font-medium">{reg.fullName}</p>
                          <p className="text-sm text-muted-foreground">{reg.email}</p>
                          <Badge variant="secondary" className="mt-1">{reg.course}</Badge>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            {new Date(reg.createdAt).toLocaleDateString()}
                          </p>
                          <Button size="sm" variant="ghost" className="mt-1" data-testid={`button-view-registration-${reg.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                    {!registrationsLoading && registrations.length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No registrations yet. Forms submitted by visitors will appear here.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contacts">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>Contact Form Submissions</CardTitle>
                <CardDescription>Review and respond to inquiries</CardDescription>
              </CardHeader>
              <CardContent>
                {contactsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between border-b pb-4">
                        <div className="space-y-2 flex-1">
                          <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
                          <div className="h-3 bg-muted rounded w-1/2 animate-pulse" />
                          <div className="h-5 bg-muted rounded w-16 animate-pulse" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {contacts.slice(0, 10).map((contact) => (
                      <div key={contact.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div>
                          <p className="font-medium">{contact.fullName}</p>
                          <p className="text-sm text-muted-foreground">{contact.subject}</p>
                          <Badge variant={contact.status === "new" ? "default" : "secondary"} className="mt-1">
                            {contact.status === "new" ? "New" : "Replied"}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            {new Date(contact.createdAt).toLocaleDateString()}
                          </p>
                          <Button size="sm" variant="ghost" className="mt-1" data-testid={`button-view-contact-${contact.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                    {!contactsLoading && contacts.length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No contact submissions yet. Forms submitted by visitors will appear here.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ads" className="space-y-4">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>Create New Advertisement</CardTitle>
                <CardDescription>Add promotional content to display on the home page</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...adForm}>
                  <form onSubmit={adForm.handleSubmit(onSubmitAd)} className="space-y-4">
                    <FormField
                      control={adForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Advertisement Title *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Senior Full Stack Developer" 
                              {...field} 
                              data-testid="input-ad-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={adForm.control}
                      name="position"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Position/Category *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Remote - Full Time" 
                              {...field} 
                              data-testid="input-ad-position"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="space-y-2">
                      <Label>Advertisement Image (Optional)</Label>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => fileInputRef.current?.click()}
                            data-testid="button-select-image"
                          >
                            <ImageIcon className="h-4 w-4 mr-2" />
                            Select Image
                          </Button>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/jpg,image/webp"
                            onChange={handleFileChange}
                            className="hidden"
                            data-testid="input-ad-image"
                          />
                          {selectedFile && (
                            <span className="text-sm text-muted-foreground">
                              {selectedFile.name}
                            </span>
                          )}
                        </div>
                        
                        {imagePreview && (
                          <div className="relative inline-block">
                            <img 
                              src={imagePreview} 
                              alt="Preview" 
                              className="h-32 w-auto rounded-md border"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              className="absolute -top-2 -right-2 h-6 w-6"
                              onClick={handleRemoveImage}
                              data-testid="button-remove-image"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Upload an image (PNG, JPEG, WebP, max 5MB)
                      </p>
                    </div>
                    
                    <FormField
                      control={adForm.control}
                      name="active"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-md border p-3">
                          <div className="space-y-0.5">
                            <FormLabel>Active Status</FormLabel>
                            <FormDescription>
                              Display this advertisement on the home page
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-ad-active"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={createAdMutation.isPending}
                      data-testid="button-upload-ad"
                      className="w-full"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {createAdMutation.isPending ? "Creating..." : "Create Advertisement"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>Active Advertisements</CardTitle>
                <CardDescription>Manage existing ads</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ads.map((ad) => (
                    <div key={ad.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                      <div>
                        <p className="font-medium">{ad.title}</p>
                        <Badge variant="outline" className="mt-1">{ad.position}</Badge>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor={`ad-active-${ad.id}`} className="text-sm">Active</Label>
                          <Switch 
                            id={`ad-active-${ad.id}`} 
                            checked={ad.active} 
                            onCheckedChange={(checked) => toggleAdMutation.mutate({ id: ad.id, active: checked })}
                            data-testid={`switch-ad-${ad.id}`} 
                          />
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => deleteAdMutation.mutate(ad.id)}
                          data-testid={`button-delete-ad-${ad.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {ads.length === 0 && (
                    <p className="text-center text-muted-foreground py-4">No advertisements yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trainings" className="space-y-4">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>{editingTraining ? "Edit Training" : "Create New Training"}</CardTitle>
                <CardDescription>Add or modify training courses offered</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...trainingForm}>
                  <form onSubmit={trainingForm.handleSubmit(onSubmitTraining)} className="space-y-4">
                    <FormField
                      control={trainingForm.control}
                      name="icon"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Icon *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-training-icon">
                                <SelectValue placeholder="Select an icon" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Shield">Shield</SelectItem>
                              <SelectItem value="Brain">Brain</SelectItem>
                              <SelectItem value="Briefcase">Briefcase</SelectItem>
                              <SelectItem value="Cloud">Cloud</SelectItem>
                              <SelectItem value="Scale">Scale</SelectItem>
                              <SelectItem value="Database">Database</SelectItem>
                              <SelectItem value="Network">Network</SelectItem>
                              <SelectItem value="Code">Code</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={trainingForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Cyber Security Fundamentals" 
                              {...field} 
                              data-testid="input-training-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={trainingForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe the training course..." 
                              {...field} 
                              data-testid="textarea-training-description"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={trainingForm.control}
                      name="duration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Duration *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., 8 weeks" 
                              {...field} 
                              data-testid="input-training-duration"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={trainingForm.control}
                      name="level"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Level *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-training-level">
                                <SelectValue placeholder="Select level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Beginner">Beginner</SelectItem>
                              <SelectItem value="Intermediate">Intermediate</SelectItem>
                              <SelectItem value="Advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={trainingForm.control}
                      name="active"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-md border p-3">
                          <div className="space-y-0.5">
                            <FormLabel>Active Status</FormLabel>
                            <FormDescription>
                              Display this training on the website
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-training-active"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex gap-2">
                      <Button 
                        type="submit" 
                        disabled={createTrainingMutation.isPending || updateTrainingMutation.isPending}
                        data-testid="button-submit-training"
                        className="flex-1"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        {editingTraining 
                          ? (updateTrainingMutation.isPending ? "Updating..." : "Update Training")
                          : (createTrainingMutation.isPending ? "Creating..." : "Create Training")}
                      </Button>
                      {editingTraining && (
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={handleCancelEditTraining}
                          data-testid="button-cancel-training"
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>All Trainings</CardTitle>
                <CardDescription>Manage existing training courses</CardDescription>
              </CardHeader>
              <CardContent>
                {trainingsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between border-b pb-4">
                        <div className="space-y-2 flex-1">
                          <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
                          <div className="h-3 bg-muted rounded w-1/2 animate-pulse" />
                          <div className="h-5 bg-muted rounded w-20 animate-pulse" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {trainings.map((training) => (
                      <div key={training.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{training.title}</p>
                            <Badge variant="outline">{training.level}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{training.description}</p>
                          <p className="text-sm text-muted-foreground mt-1">Duration: {training.duration}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <Label htmlFor={`training-active-${training.id}`} className="text-sm">Active</Label>
                            <Switch 
                              id={`training-active-${training.id}`} 
                              checked={training.active} 
                              onCheckedChange={(checked) => toggleTrainingMutation.mutate({ id: training.id, active: checked })}
                              data-testid={`switch-training-${training.id}`} 
                            />
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => handleEditTraining(training)}
                            data-testid={`button-edit-training-${training.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => deleteTrainingMutation.mutate(training.id)}
                            data-testid={`button-delete-training-${training.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {trainings.length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No trainings yet</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="it-roles" className="space-y-4">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>{editingRole ? "Edit IT Role" : "Create New IT Role"}</CardTitle>
                <CardDescription>Add or modify IT roles for staffing</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...roleForm}>
                  <form onSubmit={roleForm.handleSubmit(onSubmitRole)} className="space-y-4">
                    <FormField
                      control={roleForm.control}
                      name="icon"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Icon *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-role-icon">
                                <SelectValue placeholder="Select an icon" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Shield">Shield</SelectItem>
                              <SelectItem value="Brain">Brain</SelectItem>
                              <SelectItem value="Briefcase">Briefcase</SelectItem>
                              <SelectItem value="Cloud">Cloud</SelectItem>
                              <SelectItem value="Scale">Scale</SelectItem>
                              <SelectItem value="Database">Database</SelectItem>
                              <SelectItem value="Network">Network</SelectItem>
                              <SelectItem value="Code">Code</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={roleForm.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Development" 
                              {...field} 
                              data-testid="input-role-category"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={roleForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Full Stack Developer" 
                              {...field} 
                              data-testid="input-role-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={roleForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe the role..." 
                              {...field} 
                              data-testid="textarea-role-description"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={roleForm.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Skills (comma-separated) *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., React, Node.js, TypeScript" 
                              value={field.value?.join(", ") || ""}
                              onChange={(e) => {
                                const skills = e.target.value.split(",").map(s => s.trim()).filter(s => s);
                                field.onChange(skills);
                              }}
                              data-testid="input-role-skills"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={roleForm.control}
                      name="active"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-md border p-3">
                          <div className="space-y-0.5">
                            <FormLabel>Active Status</FormLabel>
                            <FormDescription>
                              Display this role on the website
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-role-active"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex gap-2">
                      <Button 
                        type="submit" 
                        disabled={createRoleMutation.isPending || updateRoleMutation.isPending}
                        data-testid="button-submit-role"
                        className="flex-1"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        {editingRole 
                          ? (updateRoleMutation.isPending ? "Updating..." : "Update Role")
                          : (createRoleMutation.isPending ? "Creating..." : "Create Role")}
                      </Button>
                      {editingRole && (
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={handleCancelEditRole}
                          data-testid="button-cancel-role"
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>All IT Roles</CardTitle>
                <CardDescription>Manage existing IT roles</CardDescription>
              </CardHeader>
              <CardContent>
                {rolesLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center justify-between border-b pb-4">
                        <div className="space-y-2 flex-1">
                          <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
                          <div className="h-3 bg-muted rounded w-1/2 animate-pulse" />
                          <div className="h-5 bg-muted rounded w-20 animate-pulse" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {itRoles.map((role) => (
                      <div key={role.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{role.title}</p>
                            <Badge variant="outline">{role.category}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {role.skills.map((skill, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">{skill}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <Label htmlFor={`role-active-${role.id}`} className="text-sm">Active</Label>
                            <Switch 
                              id={`role-active-${role.id}`} 
                              checked={role.active} 
                              onCheckedChange={(checked) => toggleRoleMutation.mutate({ id: role.id, active: checked })}
                              data-testid={`switch-role-${role.id}`} 
                            />
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => handleEditRole(role)}
                            data-testid={`button-edit-role-${role.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => deleteRoleMutation.mutate(role.id)}
                            data-testid={`button-delete-role-${role.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {itRoles.length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No IT roles yet</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
