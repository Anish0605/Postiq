import { useState } from "react";
import { 
  Settings as SettingsIcon, 
  Database, 
  MessageCircle, 
  CreditCard, 
  User,
  Shield,
  Save,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Settings() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Settings Saved",
        description: "Your preferences have been updated successfully.",
      });
    }, 1000);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
            <SettingsIcon className="w-8 h-8 text-foreground" />
            Settings
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your account, integrations, and preferences.
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gap-2">
          {isSaving ? <SettingsIcon className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="integrations" className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0 space-x-6 mb-8">
          <TabsTrigger 
            value="profile" 
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-2"
          >
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger 
            value="integrations" 
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-2"
          >
            <Database className="w-4 h-4 mr-2" />
            Integrations
          </TabsTrigger>
          <TabsTrigger 
            value="notifications" 
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-2"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Alerts
          </TabsTrigger>
          <TabsTrigger 
            value="billing" 
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-2"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="integrations" className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-orange-500" />
              Firebase Config
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              Connect your Firebase project to enable data persistence for your radar and matched resumes.
            </p>
            
            <div className="grid gap-4 max-w-2xl">
              <div className="grid gap-2">
                <Label htmlFor="apiKey">API Key</Label>
                <Input id="apiKey" type="password" defaultValue="AIzaSyB-xxxxxxxxxxxxxxxxxxxxxxxx" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="projectId">Project ID</Label>
                <Input id="projectId" defaultValue="postiq-career-copilot" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="senderId">Messaging Sender ID</Label>
                <Input id="senderId" defaultValue="123456789012" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="appId">App ID</Label>
                <Input id="appId" defaultValue="1:123456789012:web:abcdef123456" />
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-md border border-green-200 dark:border-green-800/30 w-fit">
              <CheckCircle2 className="w-4 h-4" />
              Successfully connected to Firebase
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-blue-500" />
              Telegram Bot API
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              Configure your Telegram bot token to enable automated push notifications when high-match jobs are found.
            </p>
            
            <div className="grid gap-4 max-w-2xl">
              <div className="grid gap-2">
                <Label htmlFor="botToken">Bot Token</Label>
                <Input id="botToken" type="password" defaultValue="1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZ" />
              </div>
            </div>
            
            <Button variant="outline" className="mt-6">Test Connection</Button>
          </div>
        </TabsContent>

        <TabsContent value="profile">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
            <div className="grid gap-6 max-w-2xl">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Alex Developer" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" defaultValue="alex@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="linkedin">LinkedIn URL</Label>
                <Input id="linkedin" defaultValue="https://linkedin.com/in/alexdev" />
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="notifications">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Alert Preferences</h2>
            
            <div className="space-y-6 max-w-2xl">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">High-Match Job Alerts</Label>
                  <p className="text-sm text-muted-foreground">Receive Telegram pings when a job score is {'>'}80%.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Daily Summary Digest</Label>
                  <p className="text-sm text-muted-foreground">Get a daily email with all jobs scanned.</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Profile Analytics</Label>
                  <p className="text-sm text-muted-foreground">Weekly report on how your resume performs against the market.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>
        </TabsContent>

      </Tabs>
    </div>
  );
}
