import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { Search, Mail, AlertCircle, MailOpen, Reply, Archive, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Contact } from "@shared/schema";

interface ContactsResponse {
  success: boolean;
  contacts: Contact[];
  stats: { total: number; new: number; replied: number };
}

const statusConfig = {
  new: { label: "New", variant: "default" as const },
  read: { label: "Read", variant: "secondary" as const },
  replied: { label: "Replied", variant: "outline" as const },
  archived: { label: "Archived", variant: "secondary" as const },
};

const subjectLabels: Record<string, string> = {
  consulting: "IT Consulting",
  support: "Technical Support",
  partnership: "Partnership",
  other: "Other",
};

export default function AdminContactsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery<ContactsResponse>({
    queryKey: ["/api/admin/contacts"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await apiRequest("PATCH", `/api/admin/contacts/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
      toast({
        title: "Status updated",
        description: "Contact status has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update status.",
        variant: "destructive",
      });
    },
  });

  const filteredContacts = data?.contacts?.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.message.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="w-12 h-12 text-destructive mb-4" />
            <h3 className="font-semibold text-lg mb-2">Failed to load contacts</h3>
            <p className="text-muted-foreground text-center">
              There was an error loading contact submissions. Please try again.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-bold mb-2">Contact Submissions</h1>
          <p className="text-muted-foreground">
            View and respond to contact form submissions
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Mail className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{data?.stats.total || 0}</p>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <MailOpen className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{data?.stats.new || 0}</p>
                  <p className="text-sm text-muted-foreground">New</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Reply className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{data?.stats.replied || 0}</p>
                  <p className="text-sm text-muted-foreground">Replied</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle>All Submissions</CardTitle>
                <CardDescription>
                  {filteredContacts.length} submission{filteredContacts.length !== 1 ? "s" : ""} found
                </CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-contacts"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredContacts.length === 0 ? (
              <div className="text-center py-12">
                <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">
                  {searchQuery ? "No contacts found" : "No submissions yet"}
                </h3>
                <p className="text-muted-foreground">
                  {searchQuery ? "Try a different search term" : "Contact submissions will appear here"}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredContacts.map((contact) => (
                  <Card key={contact.id} className="overflow-hidden">
                    <div
                      className="p-4 cursor-pointer hover-elevate"
                      onClick={() => toggleExpand(contact.id)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="font-medium">{contact.name}</span>
                            <Badge variant={statusConfig[contact.status as keyof typeof statusConfig]?.variant || "secondary"}>
                              {statusConfig[contact.status as keyof typeof statusConfig]?.label || contact.status}
                            </Badge>
                            <Badge variant="outline">
                              {subjectLabels[contact.subject] || contact.subject}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{contact.email}</p>
                          {contact.company && (
                            <p className="text-sm text-muted-foreground">{contact.company}</p>
                          )}
                          <p className="text-sm mt-2 line-clamp-2">{contact.message}</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {formatDistanceToNow(new Date(contact.createdAt), { addSuffix: true })}
                          </p>
                        </div>
                        <Button variant="ghost" size="icon" className="shrink-0">
                          {expandedId === contact.id ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>

                    {expandedId === contact.id && (
                      <div className="px-4 pb-4 pt-2 border-t border-border bg-muted/30">
                        <div className="mb-4">
                          <h4 className="text-sm font-medium mb-2">Full Message</h4>
                          <p className="text-sm whitespace-pre-wrap">{contact.message}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatusMutation.mutate({ id: contact.id, status: "read" })}
                            disabled={contact.status === "read"}
                            data-testid={`button-mark-read-${contact.id}`}
                          >
                            <MailOpen className="w-4 h-4 mr-2" />
                            Mark as Read
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatusMutation.mutate({ id: contact.id, status: "replied" })}
                            disabled={contact.status === "replied"}
                            data-testid={`button-mark-replied-${contact.id}`}
                          >
                            <Reply className="w-4 h-4 mr-2" />
                            Mark as Replied
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatusMutation.mutate({ id: contact.id, status: "archived" })}
                            disabled={contact.status === "archived"}
                            data-testid={`button-archive-${contact.id}`}
                          >
                            <Archive className="w-4 h-4 mr-2" />
                            Archive
                          </Button>
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
