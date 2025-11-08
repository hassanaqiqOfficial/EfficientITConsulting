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
  Code,
  FileVideo,
  FileImage
} from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import type { TrainingRegistration, ContactSubmission, Advertisement, Training, ItRole, SuccessStory, Blog } from "@shared/schema";
import { insertAdvertisementSchema, insertTrainingSchema, insertItRoleSchema, insertSuccessStorySchema, insertBlogSchema } from "@shared/schema";
import { z } from "zod";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const adFormSchema = insertAdvertisementSchema.omit({ imagePath: true });
const trainingFormSchema = insertTrainingSchema;
const itRoleFormSchema = insertItRoleSchema;
const storyFormSchema = insertSuccessStorySchema.omit({ mediaPath: true });
const blogFormSchema = insertBlogSchema.omit({ mediaPath: true });

type AdFormValues = z.infer<typeof adFormSchema>;
type TrainingFormValues = z.infer<typeof trainingFormSchema>;
type ItRoleFormValues = z.infer<typeof itRoleFormSchema>;
type StoryFormValues = z.infer<typeof storyFormSchema>;
type BlogFormValues = z.infer<typeof blogFormSchema>;

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [editingTraining, setEditingTraining] = useState<Training | null>(null);
  const [editingRole, setEditingRole] = useState<ItRole | null>(null);
  const [editingStory, setEditingStory] = useState<SuccessStory | null>(null);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  
  const [selectedStoryFile, setSelectedStoryFile] = useState<File | null>(null);
  const [storyMediaPreview, setStoryMediaPreview] = useState<string | null>(null);
  const storyFileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedBlogFile, setSelectedBlogFile] = useState<File | null>(null);
  const [blogMediaPreview, setBlogMediaPreview] = useState<string | null>(null);
  const blogFileInputRef = useRef<HTMLInputElement>(null);
  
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
  
  const storyForm = useForm<StoryFormValues>({
    resolver: zodResolver(storyFormSchema),
    defaultValues: {
      title: "",
      content: "",
      author: "",
      mediaType: null,
      active: true,
    },
  });
  
  const blogForm = useForm<BlogFormValues>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: {
      title: "",
      content: "",
      author: "",
      excerpt: "",
      mediaType: null,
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

  const { data: successStories = [], isLoading: storiesLoading } = useQuery<SuccessStory[]>({
    queryKey: ["/api/admin/success-stories"],
    retry: false,
  });

  const { data: blogs = [], isLoading: blogsLoading } = useQuery<Blog[]>({
    queryKey: ["/api/admin/blogs"],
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

  // Success Story file handlers
  const handleStoryFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');
      
      if (!isImage && !isVideo) {
        toast({ title: "Please select an image or video file", variant: "destructive" });
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        toast({ title: "File must be less than 10MB", variant: "destructive" });
        return;
      }
      
      setSelectedStoryFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setStoryMediaPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      
      storyForm.setValue('mediaType', isImage ? 'image' : 'video');
    }
  };

  const handleRemoveStoryMedia = () => {
    setSelectedStoryFile(null);
    setStoryMediaPreview(null);
    if (storyFileInputRef.current) {
      storyFileInputRef.current.value = '';
    }
    storyForm.setValue('mediaType', null);
  };

  // Blog file handlers
  const handleBlogFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');
      
      if (!isImage && !isVideo) {
        toast({ title: "Please select an image or video file", variant: "destructive" });
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        toast({ title: "File must be less than 10MB", variant: "destructive" });
        return;
      }
      
      setSelectedBlogFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setBlogMediaPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      
      blogForm.setValue('mediaType', isImage ? 'image' : 'video');
    }
  };

  const handleRemoveBlogMedia = () => {
    setSelectedBlogFile(null);
    setBlogMediaPreview(null);
    if (blogFileInputRef.current) {
      blogFileInputRef.current.value = '';
    }
    blogForm.setValue('mediaType', null);
  };

  // Success Story mutations
  const createStoryMutation = useMutation({
    mutationFn: async (data: StoryFormValues & { file: File | null }) => {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('content', data.content);
      formData.append('author', data.author);
      formData.append('active', String(data.active));
      if (data.mediaType) {
        formData.append('mediaType', data.mediaType);
      }
      if (data.file) {
        formData.append('media', data.file);
      }
      
      const response = await fetch('/api/success-stories', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create success story');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/success-stories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/success-stories"] });
      storyForm.reset();
      setSelectedStoryFile(null);
      setStoryMediaPreview(null);
      if (storyFileInputRef.current) {
        storyFileInputRef.current.value = '';
      }
      toast({ title: "Success Story created successfully" });
    },
    onError: (error: Error) => {
      toast({ title: error.message || "Failed to create success story", variant: "destructive" });
    },
  });

  const updateStoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: StoryFormValues & { file: File | null } }) => {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('content', data.content);
      formData.append('author', data.author);
      formData.append('active', String(data.active));
      if (data.mediaType) {
        formData.append('mediaType', data.mediaType);
      }
      if (data.file) {
        formData.append('media', data.file);
      }
      
      const response = await fetch(`/api/success-stories/${id}`, {
        method: 'PATCH',
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update success story');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/success-stories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/success-stories"] });
      setEditingStory(null);
      storyForm.reset();
      setSelectedStoryFile(null);
      setStoryMediaPreview(null);
      if (storyFileInputRef.current) {
        storyFileInputRef.current.value = '';
      }
      toast({ title: "Success Story updated successfully" });
    },
    onError: (error: Error) => {
      toast({ title: error.message || "Failed to update success story", variant: "destructive" });
    },
  });

  const deleteStoryMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/success-stories/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/success-stories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/success-stories"] });
      toast({ title: "Success Story deleted successfully" });
    },
  });

  const toggleStoryMutation = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      await apiRequest("PATCH", `/api/success-stories/${id}`, { active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/success-stories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/success-stories"] });
    },
  });

  const onSubmitStory = (data: StoryFormValues) => {
    if (editingStory) {
      updateStoryMutation.mutate({ id: editingStory.id, data: { ...data, file: selectedStoryFile } });
    } else {
      createStoryMutation.mutate({ ...data, file: selectedStoryFile });
    }
  };

  const handleEditStory = (story: SuccessStory) => {
    setEditingStory(story);
    storyForm.reset({
      title: story.title,
      content: story.content,
      author: story.author,
      mediaType: story.mediaType,
      active: story.active,
    });
  };

  const handleCancelEditStory = () => {
    setEditingStory(null);
    storyForm.reset();
    setSelectedStoryFile(null);
    setStoryMediaPreview(null);
    if (storyFileInputRef.current) {
      storyFileInputRef.current.value = '';
    }
  };

  // Blog mutations
  const createBlogMutation = useMutation({
    mutationFn: async (data: BlogFormValues & { file: File | null }) => {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('content', data.content);
      formData.append('author', data.author);
      formData.append('excerpt', data.excerpt);
      formData.append('active', String(data.active));
      if (data.mediaType) {
        formData.append('mediaType', data.mediaType);
      }
      if (data.file) {
        formData.append('media', data.file);
      }
      
      const response = await fetch('/api/blogs', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create blog');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/blogs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/blogs"] });
      blogForm.reset();
      setSelectedBlogFile(null);
      setBlogMediaPreview(null);
      if (blogFileInputRef.current) {
        blogFileInputRef.current.value = '';
      }
      toast({ title: "Blog created successfully" });
    },
    onError: (error: Error) => {
      toast({ title: error.message || "Failed to create blog", variant: "destructive" });
    },
  });

  const updateBlogMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: BlogFormValues & { file: File | null } }) => {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('content', data.content);
      formData.append('author', data.author);
      formData.append('excerpt', data.excerpt);
      formData.append('active', String(data.active));
      if (data.mediaType) {
        formData.append('mediaType', data.mediaType);
      }
      if (data.file) {
        formData.append('media', data.file);
      }
      
      const response = await fetch(`/api/blogs/${id}`, {
        method: 'PATCH',
        body: formData,
        credentials: 'include',
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update blog');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/blogs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/blogs"] });
      setEditingBlog(null);
      blogForm.reset();
      setSelectedBlogFile(null);
      setBlogMediaPreview(null);
      if (blogFileInputRef.current) {
        blogFileInputRef.current.value = '';
      }
      toast({ title: "Blog updated successfully" });
    },
    onError: (error: Error) => {
      toast({ title: error.message || "Failed to update blog", variant: "destructive" });
    },
  });

  const deleteBlogMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/blogs/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/blogs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/blogs"] });
      toast({ title: "Blog deleted successfully" });
    },
  });

  const toggleBlogMutation = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      await apiRequest("PATCH", `/api/blogs/${id}`, { active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/blogs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/blogs"] });
    },
  });

  const onSubmitBlog = (data: BlogFormValues) => {
    if (editingBlog) {
      updateBlogMutation.mutate({ id: editingBlog.id, data: { ...data, file: selectedBlogFile } });
    } else {
      createBlogMutation.mutate({ ...data, file: selectedBlogFile });
    }
  };

  const handleEditBlog = (blog: Blog) => {
    setEditingBlog(blog);
    blogForm.reset({
      title: blog.title,
      content: blog.content,
      author: blog.author,
      excerpt: blog.excerpt,
      mediaType: blog.mediaType,
      active: blog.active,
    });
  };

  const handleCancelEditBlog = () => {
    setEditingBlog(null);
    blogForm.reset();
    setSelectedBlogFile(null);
    setBlogMediaPreview(null);
    if (blogFileInputRef.current) {
      blogFileInputRef.current.value = '';
    }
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
            <TabsTrigger value="success-stories" data-testid="tab-success-stories">Success Stories</TabsTrigger>
            <TabsTrigger value="blogs" data-testid="tab-blogs">Blogs</TabsTrigger>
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

          <TabsContent value="success-stories" className="space-y-4">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>{editingStory ? "Edit Success Story" : "Create New Success Story"}</CardTitle>
                <CardDescription>Share client success stories and testimonials</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...storyForm}>
                  <form onSubmit={storyForm.handleSubmit(onSubmitStory)} className="space-y-4">
                    <FormField
                      control={storyForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., How Company X Transformed Their IT Operations" 
                              {...field} 
                              data-testid="input-story-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={storyForm.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Content *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Write the full success story..." 
                              {...field} 
                              data-testid="textarea-story-content"
                              rows={6}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={storyForm.control}
                      name="author"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Author *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., John Smith - CEO, Company X" 
                              {...field} 
                              data-testid="input-story-author"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="space-y-2">
                      <Label>Media (Optional)</Label>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => storyFileInputRef.current?.click()}
                            data-testid="button-select-story-media"
                          >
                            <FileImage className="h-4 w-4 mr-2" />
                            Select Media
                          </Button>
                          <input
                            ref={storyFileInputRef}
                            type="file"
                            accept="image/*,video/*"
                            onChange={handleStoryFileChange}
                            className="hidden"
                            data-testid="input-story-media"
                          />
                          {selectedStoryFile && (
                            <span className="text-sm text-muted-foreground">
                              {selectedStoryFile.name}
                            </span>
                          )}
                        </div>
                        
                        {storyMediaPreview && (
                          <div className="relative inline-block">
                            {storyForm.watch('mediaType') === 'image' ? (
                              <img 
                                src={storyMediaPreview} 
                                alt="Preview" 
                                className="h-32 w-auto rounded-md border"
                              />
                            ) : (
                              <video 
                                src={storyMediaPreview} 
                                className="h-32 w-auto rounded-md border"
                                controls
                              />
                            )}
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              className="absolute -top-2 -right-2 h-6 w-6"
                              onClick={handleRemoveStoryMedia}
                              data-testid="button-remove-story-media"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Upload an image or video (max 10MB)
                      </p>
                    </div>
                    
                    <FormField
                      control={storyForm.control}
                      name="mediaType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Media Type</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || "none"}>
                            <FormControl>
                              <SelectTrigger data-testid="select-story-media-type">
                                <SelectValue placeholder="Select media type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="none">None</SelectItem>
                              <SelectItem value="image">Image</SelectItem>
                              <SelectItem value="video">Video</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={storyForm.control}
                      name="active"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-md border p-3">
                          <div className="space-y-0.5">
                            <FormLabel>Active Status</FormLabel>
                            <FormDescription>
                              Display this success story on the website
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-story-active"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex gap-2">
                      <Button 
                        type="submit" 
                        disabled={createStoryMutation.isPending || updateStoryMutation.isPending}
                        data-testid="button-submit-story"
                        className="flex-1"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        {editingStory 
                          ? (updateStoryMutation.isPending ? "Updating..." : "Update Success Story")
                          : (createStoryMutation.isPending ? "Creating..." : "Create Success Story")}
                      </Button>
                      {editingStory && (
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={handleCancelEditStory}
                          data-testid="button-cancel-story"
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
                <CardTitle>All Success Stories</CardTitle>
                <CardDescription>Manage existing success stories</CardDescription>
              </CardHeader>
              <CardContent>
                {storiesLoading ? (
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
                    {successStories.map((story) => (
                      <div key={story.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div className="flex-1">
                          <p className="font-medium">{story.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">{story.author}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {story.content.substring(0, 100)}...
                          </p>
                          {story.mediaType && story.mediaPath && (
                            <div className="mt-2">
                              {story.mediaType === 'image' ? (
                                <img 
                                  src={story.mediaPath} 
                                  alt={story.title}
                                  className="h-20 w-auto rounded border"
                                />
                              ) : (
                                <video 
                                  src={story.mediaPath}
                                  className="h-20 w-auto rounded border"
                                  controls
                                />
                              )}
                            </div>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline">
                              {story.mediaType === 'image' ? <FileImage className="h-3 w-3 mr-1" /> : 
                               story.mediaType === 'video' ? <FileVideo className="h-3 w-3 mr-1" /> : null}
                              {story.mediaType || 'No media'}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <Label htmlFor={`story-active-${story.id}`} className="text-sm">Active</Label>
                            <Switch 
                              id={`story-active-${story.id}`} 
                              checked={story.active} 
                              onCheckedChange={(checked) => toggleStoryMutation.mutate({ id: story.id, active: checked })}
                              data-testid={`switch-story-${story.id}`} 
                            />
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => handleEditStory(story)}
                            data-testid={`button-edit-story-${story.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => deleteStoryMutation.mutate(story.id)}
                            data-testid={`button-delete-story-${story.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {successStories.length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No success stories yet</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="blogs" className="space-y-4">
            <Card className="overflow-visible">
              <CardHeader>
                <CardTitle>{editingBlog ? "Edit Blog" : "Create New Blog"}</CardTitle>
                <CardDescription>Create and publish blog articles</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...blogForm}>
                  <form onSubmit={blogForm.handleSubmit(onSubmitBlog)} className="space-y-4">
                    <FormField
                      control={blogForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., 5 Tips for Effective IT Staffing" 
                              {...field} 
                              data-testid="input-blog-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={blogForm.control}
                      name="excerpt"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Excerpt *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Brief summary of the blog post..." 
                              {...field} 
                              data-testid="input-blog-excerpt"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={blogForm.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Content *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Write the full blog content..." 
                              {...field} 
                              data-testid="textarea-blog-content"
                              rows={8}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={blogForm.control}
                      name="author"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Author *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Jane Doe" 
                              {...field} 
                              data-testid="input-blog-author"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="space-y-2">
                      <Label>Media (Optional)</Label>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => blogFileInputRef.current?.click()}
                            data-testid="button-select-blog-media"
                          >
                            <FileImage className="h-4 w-4 mr-2" />
                            Select Media
                          </Button>
                          <input
                            ref={blogFileInputRef}
                            type="file"
                            accept="image/*,video/*"
                            onChange={handleBlogFileChange}
                            className="hidden"
                            data-testid="input-blog-media"
                          />
                          {selectedBlogFile && (
                            <span className="text-sm text-muted-foreground">
                              {selectedBlogFile.name}
                            </span>
                          )}
                        </div>
                        
                        {blogMediaPreview && (
                          <div className="relative inline-block">
                            {blogForm.watch('mediaType') === 'image' ? (
                              <img 
                                src={blogMediaPreview} 
                                alt="Preview" 
                                className="h-32 w-auto rounded-md border"
                              />
                            ) : (
                              <video 
                                src={blogMediaPreview} 
                                className="h-32 w-auto rounded-md border"
                                controls
                              />
                            )}
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              className="absolute -top-2 -right-2 h-6 w-6"
                              onClick={handleRemoveBlogMedia}
                              data-testid="button-remove-blog-media"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Upload an image or video (max 10MB)
                      </p>
                    </div>
                    
                    <FormField
                      control={blogForm.control}
                      name="mediaType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Media Type</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || "none"}>
                            <FormControl>
                              <SelectTrigger data-testid="select-blog-media-type">
                                <SelectValue placeholder="Select media type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="none">None</SelectItem>
                              <SelectItem value="image">Image</SelectItem>
                              <SelectItem value="video">Video</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={blogForm.control}
                      name="active"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-md border p-3">
                          <div className="space-y-0.5">
                            <FormLabel>Active Status</FormLabel>
                            <FormDescription>
                              Publish this blog on the website
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-blog-active"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex gap-2">
                      <Button 
                        type="submit" 
                        disabled={createBlogMutation.isPending || updateBlogMutation.isPending}
                        data-testid="button-submit-blog"
                        className="flex-1"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        {editingBlog 
                          ? (updateBlogMutation.isPending ? "Updating..." : "Update Blog")
                          : (createBlogMutation.isPending ? "Creating..." : "Create Blog")}
                      </Button>
                      {editingBlog && (
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={handleCancelEditBlog}
                          data-testid="button-cancel-blog"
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
                <CardTitle>All Blogs</CardTitle>
                <CardDescription>Manage existing blog posts</CardDescription>
              </CardHeader>
              <CardContent>
                {blogsLoading ? (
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
                    {blogs.map((blog) => (
                      <div key={blog.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div className="flex-1">
                          <p className="font-medium">{blog.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">{blog.author}</p>
                          <p className="text-sm text-muted-foreground mt-1">{blog.excerpt}</p>
                          {blog.mediaType && blog.mediaPath && (
                            <div className="mt-2">
                              {blog.mediaType === 'image' ? (
                                <img 
                                  src={blog.mediaPath} 
                                  alt={blog.title}
                                  className="h-20 w-auto rounded border"
                                />
                              ) : (
                                <video 
                                  src={blog.mediaPath}
                                  className="h-20 w-auto rounded border"
                                  controls
                                />
                              )}
                            </div>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline">
                              {blog.mediaType === 'image' ? <FileImage className="h-3 w-3 mr-1" /> : 
                               blog.mediaType === 'video' ? <FileVideo className="h-3 w-3 mr-1" /> : null}
                              {blog.mediaType || 'No media'}
                            </Badge>
                            <Badge variant="secondary">
                              {new Date(blog.createdAt).toLocaleDateString()}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <Label htmlFor={`blog-active-${blog.id}`} className="text-sm">Active</Label>
                            <Switch 
                              id={`blog-active-${blog.id}`} 
                              checked={blog.active} 
                              onCheckedChange={(checked) => toggleBlogMutation.mutate({ id: blog.id, active: checked })}
                              data-testid={`switch-blog-${blog.id}`} 
                            />
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => handleEditBlog(blog)}
                            data-testid={`button-edit-blog-${blog.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => deleteBlogMutation.mutate(blog.id)}
                            data-testid={`button-delete-blog-${blog.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {blogs.length === 0 && (
                      <p className="text-center text-muted-foreground py-4">No blogs yet</p>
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
