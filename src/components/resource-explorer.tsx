"use client";

import { useState } from "react";
import { CardContent, CardHeader } from "@/components/ui/card";
import { ResourceItem } from "@/components/resource-item";
import { SearchInput } from "@/components/search-input";
import { resourceData } from "@/types/resource";
import { countTotalResources, searchResources } from "@/lib/resource-utils";

export function ResourceExplorer() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter resources based on search
  const filteredResources = searchTerm.trim()
    ? searchResources(resourceData, searchTerm)
    : resourceData;

  // Count resources after filtering
  const totalResources = countTotalResources(filteredResources || resourceData);

  return (
    <>
      <CardHeader className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-semibold leading-none tracking-tight text-gray-100 mb-1">
              Machine Learning Resources
            </h1>
            <div className="text-sm text-gray-400">
              Total Resources: {totalResources}
            </div>
          </div>
        </div>
        <SearchInput value={searchTerm} onChange={setSearchTerm} />
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {filteredResources?.children?.map((resource) => (
            <ResourceItem key={resource.id} resource={resource} />
          )) || (
            <div className="text-center text-gray-400 py-8">
              No resources found
            </div>
          )}
        </div>
      </CardContent>
    </>
  );
}
