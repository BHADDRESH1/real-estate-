import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { mockProperties, mockLeads, formatPrice } from '@/data/mockData';
import { Property, Lead } from '@/types/property';
import {
  LayoutDashboard, Building2, Users, IndianRupee, Settings, LogOut,
  Plus, Search, MoreVertical, Phone, Mail, MessageSquare, MapPin,
  Eye, Edit, Trash2, ChevronRight, Shield, TrendingUp, Clock,
  ArrowUpRight, ArrowDownRight, DollarSign, AlertCircle,
  User, Bell, Lock, Globe, Moon
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const AdminDashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate('/admin/login');
    }
  }, [navigate]);

  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (!isAuthenticated) {
    return null; // or a loading spinner
  }

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/admin/login');
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const stats = [
    { label: 'Total Properties', value: properties.length, icon: Building2, color: 'bg-primary' },
    { label: 'Active Leads', value: leads.filter(l => l.status !== 'closed' && l.status !== 'rejected').length, icon: Users, color: 'bg-gold' },
    { label: 'This Month Revenue', value: '₹2.5L', icon: IndianRupee, color: 'bg-forest-light' },
    { label: 'Deals Closed', value: leads.filter(l => l.status === 'closed').length, icon: TrendingUp, color: 'bg-primary' },
  ];

  const mockRevenueData = [
    { name: 'Jan', revenue: 150000, projected: 180000 },
    { name: 'Feb', revenue: 220000, projected: 200000 },
    { name: 'Mar', revenue: 180000, projected: 220000 },
    { name: 'Apr', revenue: 280000, projected: 250000 },
    { name: 'May', revenue: 350000, projected: 300000 },
    { name: 'Jun', revenue: 420000, projected: 380000 },
  ];

  const mockTransactions = [
    { id: 1, property: 'Riverside Plot #22', client: 'John Doe', amount: 2500000, date: '2024-06-15', status: 'Completed' },
    { id: 2, property: 'Green Valley Acre', client: 'Alice Smith', amount: 1800000, date: '2024-06-12', status: 'Pending' },
    { id: 3, property: 'Highland Estate', client: 'Bob Wilson', amount: 4500000, date: '2024-06-10', status: 'Completed' },
    { id: 4, property: 'Industrial Zone A', client: 'Tech Corp', amount: 12000000, date: '2024-06-05', status: 'Processing' },
  ];

  const getStatusBadge = (status: Lead['status']) => {
    const statusConfig: Record<Lead['status'], { label: string; className: string }> = {
      'new': { label: 'New', className: 'bg-blue-100 text-blue-800' },
      'contacted': { label: 'Contacted', className: 'bg-yellow-100 text-yellow-800' },
      'verified': { label: 'Verified', className: 'bg-green-100 text-green-800' },
      'site-visit': { label: 'Site Visit', className: 'bg-purple-100 text-purple-800' },
      'negotiation': { label: 'Negotiation', className: 'bg-orange-100 text-orange-800' },
      'closed': { label: 'Closed', className: 'bg-emerald-100 text-emerald-800' },
      'rejected': { label: 'Rejected', className: 'bg-red-100 text-red-800' },
    };
    const config = statusConfig[status];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const updateLeadStatus = (leadId: string, newStatus: Lead['status']) => {
    setLeads(leads.map(lead =>
      lead.id === leadId ? { ...lead, status: newStatus } : lead
    ));
    toast({
      title: "Status Updated",
      description: `Lead status changed to ${newStatus}`,
    });
  };

  const [propertyToDelete, setPropertyToDelete] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    areaName: '',
    radiusKm: '',
    landSize: '',
    landUnit: 'acres',
    priceMin: '',
    priceMax: '',
    landType: 'Agricultural',
    description: '',
    features: ''
  });

  const handleEditClick = (property: Property) => {
    setEditingId(property.id);
    setFormData({
      title: property.title,
      areaName: property.areaName,
      radiusKm: property.radiusKm.toString(),
      landSize: property.landSize.toString(),
      landUnit: property.landUnit,
      priceMin: property.priceMin.toString(),
      priceMax: property.priceMax.toString(),
      landType: property.landType,
      description: property.description,
      features: property.features.join(', ')
    });
    setIsAddPropertyOpen(true);
  };

  const handleCreateClick = () => {
    setEditingId(null);
    setFormData({
      title: '',
      areaName: '',
      radiusKm: '',
      landSize: '',
      landUnit: 'acres',
      priceMin: '',
      priceMax: '',
      landType: 'Agricultural',
      description: '',
      features: ''
    });
    setIsAddPropertyOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProperty: Property = {
      id: editingId || (Math.random() * 1000).toString(),
      ...formData,
      radiusKm: Number(formData.radiusKm),
      landSize: Number(formData.landSize),
      priceMin: Number(formData.priceMin),
      priceMax: Number(formData.priceMax),
      features: formData.features.split(',').map(f => f.trim()),
      status: 'active',
      imageUrl: '/placeholder.svg',
      images: [], // Placeholder
      amenities: [], // Placeholder
      isPremium: false,
      createdAt: new Date(),
      updatedAt: new Date()
    } as Property;

    if (editingId) {
      setProperties(properties.map(p => p.id === editingId ? { ...newProperty, id: editingId } : p));
      toast({ title: "Property Updated", description: "The property details have been updated." });
    } else {
      setProperties([...properties, newProperty]);
      toast({ title: "Property Added", description: "New property has been listed." });
    }
    setIsAddPropertyOpen(false);
  };

  const handleDeleteClick = (id: string) => {
    setPropertyToDelete(id);
  };

  const confirmDelete = () => {
    if (propertyToDelete) {
      setProperties(properties.filter(p => p.id !== propertyToDelete));
      toast({
        title: "Property Deleted",
        description: "The property has been removed from listings.",
        variant: "destructive"
      });
      setPropertyToDelete(null);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden lg:flex flex-col">
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold text-foreground">SecureLand</span>
              <span className="text-[10px] text-muted-foreground -mt-1">Admin Panel</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'properties', label: 'Properties', icon: Building2 },
            { id: 'leads', label: 'Leads', icon: Users },
            { id: 'revenue', label: 'Revenue', icon: IndianRupee },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === item.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-card border-b border-border p-4 lg:p-6 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-xl lg:text-2xl font-bold text-foreground capitalize">
                {activeTab}
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your properties and leads
              </p>
            </div>
            {activeTab === 'properties' && (
              <Dialog open={isAddPropertyOpen} onOpenChange={setIsAddPropertyOpen}>
                <Button variant="gold" className="gap-2" onClick={handleCreateClick}>
                  <Plus className="w-4 h-4" />
                  Add Property
                </Button>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-xl">{editingId ? 'Edit Property' : 'Add New Property'}</DialogTitle>
                  </DialogHeader>
                  <form className="space-y-4 mt-4" onSubmit={handleFormSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <Label>Property Title</Label>
                        <Input
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="e.g., Prime Agricultural Land"
                          required
                        />
                      </div>
                      <div>
                        <Label>Area Name</Label>
                        <Input
                          value={formData.areaName}
                          onChange={(e) => setFormData({ ...formData, areaName: e.target.value })}
                          placeholder="e.g., Near Guntur"
                          required
                        />
                      </div>
                      <div>
                        <Label>Radius (km)</Label>
                        <Input
                          type="number"
                          value={formData.radiusKm}
                          onChange={(e) => setFormData({ ...formData, radiusKm: e.target.value })}
                          placeholder="8"
                          required
                        />
                      </div>
                      <div>
                        <Label>Land Size</Label>
                        <Input
                          type="number"
                          value={formData.landSize}
                          onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
                          placeholder="500"
                          required
                        />
                      </div>
                      <div>
                        <Label>Unit</Label>
                        <Select value={formData.landUnit} onValueChange={(val) => setFormData({ ...formData, landUnit: val })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sq yards">Sq Yards</SelectItem>
                            <SelectItem value="sq feet">Sq Feet</SelectItem>
                            <SelectItem value="acres">Acres</SelectItem>
                            <SelectItem value="cents">Cents</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Minimum Price</Label>
                        <Input
                          type="number"
                          value={formData.priceMin}
                          onChange={(e) => setFormData({ ...formData, priceMin: e.target.value })}
                          placeholder="1500000"
                          required
                        />
                      </div>
                      <div>
                        <Label>Maximum Price</Label>
                        <Input
                          type="number"
                          value={formData.priceMax}
                          onChange={(e) => setFormData({ ...formData, priceMax: e.target.value })}
                          placeholder="1800000"
                          required
                        />
                      </div>
                      <div>
                        <Label>Land Type</Label>
                        <Select value={formData.landType} onValueChange={(val) => setFormData({ ...formData, landType: val })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Agricultural">Agricultural</SelectItem>
                            <SelectItem value="Residential">Residential</SelectItem>
                            <SelectItem value="Commercial">Commercial</SelectItem>
                            <SelectItem value="Industrial">Industrial</SelectItem>
                            <SelectItem value="Mixed">Mixed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="col-span-2">
                        <Label>Description</Label>
                        <Textarea
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          placeholder="Describe the property..."
                          rows={3}
                          required
                        />
                      </div>
                      <div className="col-span-2">
                        <Label>Features (comma-separated)</Label>
                        <Input
                          value={formData.features}
                          onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                          placeholder="Road Access, Water Source, Electricity"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <Button type="button" variant="outline" onClick={() => setIsAddPropertyOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" variant="gold">
                        {editingId ? 'Update Property' : 'Add Property'}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </header>

        {/* Content */}
        <div className="p-4 lg:p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-card rounded-xl p-6 border border-border shadow-soft">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                        <stat.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="font-serif text-2xl font-bold text-foreground">{stat.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Leads */}
              <div className="bg-card rounded-xl border border-border">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h2 className="font-serif text-lg font-semibold text-foreground">Recent Leads</h2>
                  <Button variant="ghost" size="sm" onClick={() => setActiveTab('leads')}>
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
                <div className="divide-y divide-border">
                  {leads.slice(0, 4).map((lead) => (
                    <div key={lead.id} className="p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-foreground">
                            {lead.userName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{lead.userName}</p>
                          <p className="text-sm text-muted-foreground">{lead.propertyTitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {getStatusBadge(lead.status)}
                        <span className="text-xs text-muted-foreground">
                          {lead.createdAt.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'properties' && (
            <div className="bg-card rounded-xl border border-border">
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search properties..." className="pl-10" />
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary/30">
                    <tr>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Property</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Location</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Size</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Price Range</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Type</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {properties.map((property) => (
                      <tr key={property.id} className="hover:bg-secondary/30 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {property.isPremium && <Badge variant="secondary" className="bg-gold/20 text-gold">Premium</Badge>}
                            <span className="font-medium text-foreground">{property.title}</span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">
                          {property.areaName} (~{property.radiusKm}km)
                        </td>
                        <td className="p-4 text-sm text-foreground">
                          {property.landSize} {property.landUnit}
                        </td>
                        <td className="p-4 text-sm text-foreground">
                          {formatPrice(property.priceMin)} - {formatPrice(property.priceMax)}
                        </td>
                        <td className="p-4">
                          <Badge variant="outline">{property.landType}</Badge>
                        </td>
                        <td className="p-4">
                          <Badge className={property.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {property.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" asChild>
                              <Link to={`/properties/${property.id}`}>
                                <Eye className="w-4 h-4" />
                              </Link>
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleEditClick(property)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteClick(property.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="bg-card rounded-xl border border-border">
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search leads..." className="pl-10" />
                  </div>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="contacted">Contacted</SelectItem>
                      <SelectItem value="verified">Verified</SelectItem>
                      <SelectItem value="site-visit">Site Visit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="divide-y divide-border">
                {leads.map((lead) => (
                  <div key={lead.id} className="p-4 hover:bg-secondary/30 transition-colors">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">
                              {lead.userName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{lead.userName}</p>
                            <p className="text-sm text-muted-foreground">{lead.propertyTitle}</p>
                          </div>
                          {getStatusBadge(lead.status)}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {lead.userPhone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {lead.userEmail}
                          </span>
                          <span className="flex items-center gap-1">
                            <IndianRupee className="w-4 h-4" />
                            {lead.budget}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {lead.createdAt.toLocaleDateString()}
                          </span>
                        </div>
                        {lead.message && (
                          <p className="mt-2 text-sm text-muted-foreground bg-secondary/50 rounded-lg p-3">
                            "{lead.message}"
                          </p>
                        )}
                        {lead.notes.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {lead.notes.map((note, i) => (
                              <p key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                                <MessageSquare className="w-3 h-3" />
                                {note}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Select
                          value={lead.status}
                          onValueChange={(value) => updateLeadStatus(lead.id, value as Lead['status'])}
                        >
                          <SelectTrigger className="w-36">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="contacted">Contacted</SelectItem>
                            <SelectItem value="verified">Verified</SelectItem>
                            <SelectItem value="site-visit">Site Visit</SelectItem>
                            <SelectItem value="negotiation">Negotiation</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'revenue' && (
            <div className="space-y-6">
              {/* Revenue Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Revenue (YTD)', value: '₹1.5Cr', change: '+12%', trend: 'up', icon: IndianRupee, color: 'text-primary' },
                  { label: 'Monthly Recurring', value: '₹4.2L', change: '+5%', trend: 'up', icon: Clock, color: 'text-blue-600' },
                  { label: 'Pending Settlements', value: '₹25L', change: '-2%', trend: 'down', icon: AlertCircle, color: 'text-orange-500' },
                  { label: 'Avg Deal Size', value: '₹18L', change: '+8%', trend: 'up', icon: TrendingUp, color: 'text-green-600' },
                ].map((stat, i) => (
                  <div key={i} className="bg-card rounded-xl p-6 border border-border shadow-soft">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-secondary rounded-lg">
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <Badge variant={stat.trend === 'up' ? 'default' : 'destructive'} className="gap-1">
                        {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {stat.change}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <h3 className="font-serif text-2xl font-bold">{stat.value}</h3>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-serif text-lg font-bold">Revenue Overview</h3>
                      <p className="text-sm text-muted-foreground">Monthly revenue vs projected</p>
                    </div>
                    <Select defaultValue="6m">
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6m">Last 6 Months</SelectItem>
                        <SelectItem value="1y">Last Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mockRevenueData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(value) => `₹${value / 1000}k`}
                        />
                        <Tooltip
                          formatter={(value: number) => [`₹${value.toLocaleString()}`, undefined]}
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Bar dataKey="revenue" fill="#1a365d" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="projected" fill="#e2b94c" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border p-6">
                  <h3 className="font-serif text-lg font-bold mb-4">Traffic Sources</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Direct', value: 45, color: 'bg-primary' },
                      { name: 'Social Media', value: 30, color: 'bg-gold' },
                      { name: 'Referral', value: 15, color: 'bg-forest-light' },
                      { name: 'Organic Search', value: 10, color: 'bg-orange-400' },
                    ].map((source, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{source.name}</span>
                          <span className="text-muted-foreground">{source.value}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div className={`h-full ${source.color}`} style={{ width: `${source.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-border">
                    <h4 className="font-semibold mb-3">Recent Alerts</h4>
                    <div className="space-y-3">
                      <div className="flex gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5" />
                        <p className="text-muted-foreground">Payment overdue for <span className="text-foreground font-medium">Plot #44</span></p>
                      </div>
                      <div className="flex gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5" />
                        <p className="text-muted-foreground">New high-value lead assigned</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transactions Table */}
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h3 className="font-serif text-lg font-bold">Recent Transactions</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-secondary/30">
                      <tr>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Property</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Client</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Amount</th>
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {mockTransactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-secondary/30 transition-colors">
                          <td className="p-4 font-medium">{tx.property}</td>
                          <td className="p-4 text-muted-foreground">{tx.client}</td>
                          <td className="p-4 text-muted-foreground">{tx.date}</td>
                          <td className="p-4 font-medium">₹{tx.amount.toLocaleString()}</td>
                          <td className="p-4">
                            <Badge variant={tx.status === 'Completed' ? 'default' : 'outline'} className={tx.status === 'Completed' ? 'bg-green-100 text-green-800 hover:bg-green-200' : ''}>
                              {tx.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Profile Settings */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold">Profile Settings</h2>
                    <p className="text-sm text-muted-foreground">Manage your personal information</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" defaultValue="Admin User" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" defaultValue="admin@secureland.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" defaultValue="+91 98765 43210" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" defaultValue="Super Admin" disabled className="bg-muted" />
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button variant="gold">Save Changes</Button>
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                    <Bell className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold">Notifications</h2>
                    <p className="text-sm text-muted-foreground">Configure how you receive alerts</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                    <div className="space-y-0.5">
                      <Label className="text-base">New Lead Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive emails when new leads arrive</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                    <div className="space-y-0.5">
                      <Label className="text-base">Weekly Reports</Label>
                      <p className="text-sm text-muted-foreground">Get a summary of activity every Monday</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                    <div className="space-y-0.5">
                      <Label className="text-base">Marketing Emails</Label>
                      <p className="text-sm text-muted-foreground">Receive updates about new features</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>

              {/* Security */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <Lock className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl font-bold">Security</h2>
                    <p className="text-sm text-muted-foreground">Protect your account</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                    <div>
                      <h4 className="font-medium">Password</h4>
                      <p className="text-sm text-muted-foreground">Last changed 3 months ago</p>
                    </div>
                    <Button variant="outline" onClick={() => toast({ title: "Email Sent", description: "Password reset link sent to your email." })}>
                      Change Password
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                    <div>
                      <h4 className="font-medium">Two-Factor Authentication</h4>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <AlertDialog open={!!propertyToDelete} onOpenChange={() => setPropertyToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the property listing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;
