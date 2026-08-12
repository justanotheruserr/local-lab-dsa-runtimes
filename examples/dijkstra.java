import java.util.*;

public class Main {
    static class Edge {
        int to, weight;
        Edge(int to, int weight) { this.to = to; this.weight = weight; }
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        System.out.print("Vertices and edges: ");
        int n = input.nextInt();
        int m = input.nextInt();
        List<List<Edge>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int from = input.nextInt();
            int to = input.nextInt();
            int weight = input.nextInt();
            graph.get(from).add(new Edge(to, weight));
        }
        int source = input.nextInt();
        long[] distance = new long[n];
        Arrays.fill(distance, Long.MAX_VALUE);
        distance[source] = 0;
        PriorityQueue<long[]> queue = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        queue.add(new long[]{0, source});
        while (!queue.isEmpty()) {
            long[] current = queue.poll();
            if (current[0] != distance[(int) current[1]]) continue;
            for (Edge edge : graph.get((int) current[1])) {
                long candidate = current[0] + edge.weight;
                if (candidate < distance[edge.to]) {
                    distance[edge.to] = candidate;
                    queue.add(new long[]{candidate, edge.to});
                }
            }
        }
        System.out.println(Arrays.toString(distance));
    }
}
