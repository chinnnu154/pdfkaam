import { useState } from "react";
import { useListTools } from "@workspace/api-client-react";
import { ToolCard } from "../components/ToolCard";
import { Input } from "../components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Search } from "lucide-react";
import { Skeleton } from "../components/ui/skeleton";
import { useSeoMeta } from "../hooks/useSeoMeta";

export default function Tools() {
  useSeoMeta({
    title: "All PDF Tools — Merge, Split, Compress, Convert & AI",
    description: "Browse all 25 free and premium PDF tools. Merge PDFs, compress files, split documents, convert to Word, and use AI to chat with your PDFs.",
  });
  const { data: tools, isLoading } = useListTools();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTools = tools?.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase()) || 
                          tool.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || tool.tier === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-bold mb-3 tracking-tight">All PDF Tools</h1>
          <p className="text-lg text-muted-foreground">Everything you need to manage your documents in one place.</p>
        </div>
        
        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search tools..." 
              className="pl-9 bg-background"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full mb-8" onValueChange={setFilter}>
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="all" className="rounded-md">All Tools</TabsTrigger>
          <TabsTrigger value="basic" className="rounded-md text-green-700 data-[state=active]:bg-green-100 data-[state=active]:text-green-800">Free</TabsTrigger>
          <TabsTrigger value="mid" className="rounded-md text-blue-700 data-[state=active]:bg-blue-100 data-[state=active]:text-blue-800">Standard</TabsTrigger>
          <TabsTrigger value="ai" className="rounded-md text-purple-700 data-[state=active]:bg-purple-100 data-[state=active]:text-purple-800">AI-Powered</TabsTrigger>
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 12 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools?.map((tool) => (
            <div key={tool.id} className={tool.tier === 'ai' ? 'light' : ''}>
              <ToolCard tool={tool} />
            </div>
          ))}
          {filteredTools?.length === 0 && (
            <div className="col-span-full py-20 text-center text-muted-foreground bg-muted/20 rounded-2xl border border-dashed">
              <Search className="w-10 h-10 mx-auto mb-4 opacity-20" />
              <p className="text-lg font-medium text-foreground">No tools found</p>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
