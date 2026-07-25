import hashlib
from typing import Dict, Set, List, Optional
import networkx as nx

class UnionFind:
    def __init__(self):
        self.parent: Dict[str, str] = {}
        self.rank: Dict[str, int] = {}

    def find(self, i: str) -> str:
        if i not in self.parent:
            self.parent[i] = i
            self.rank[i] = 0
            return i
        if self.parent[i] == i:
            return i
        self.parent[i] = self.find(self.parent[i])
        return self.parent[i]

    def union(self, i: str, j: str):
        root_i = self.find(i)
        root_j = self.find(j)
        if root_i != root_j:
            if self.rank[root_i] < self.rank[root_j]:
                root_i, root_j = root_j, root_i
            self.parent[root_j] = root_i
            if self.rank[root_i] == self.rank[root_j]:
                self.rank[root_i] += 1

class IdentityResolutionGraph:
    def __init__(self):
        self.dsu = UnionFind()
        self.graph = nx.Graph()

    def add_event_identifiers(self, identifiers: Dict[str, Optional[str]]):
        valid_ids = [f"{k}:{v}" for k, v in identifiers.items() if v is not None]

        for i in range(len(valid_ids)):
            for j in range(i+1, len(valid_ids)):
                self.dsu.union(valid_ids[i], valid_ids[j])
                self.graph.add_edge(valid_ids[i], valid_ids[j], weight=1.0)

    def get_canonical_id(self, identifier_type: str, value: str) -> str:
        key = f"{identifier_type}:{value}"
        root=  self.dsu.find(key)

        return "AMEX_PID_" + hashlib.sha256(root.encode()).hexdigest()[:12].upper()
    