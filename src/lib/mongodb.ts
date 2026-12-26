import dns from "node:dns/promises";
import { MongoClient } from "mongodb";

// 일부 Windows 환경에서 Node.js가 시스템 DNS 설정을 읽지 못하고 127.0.0.1만 잡아
// mongodb+srv 주소 조회가 실패한다(ECONNREFUSED). 그 경우에만 공용 DNS를 쓴다.
function fixWindowsDns() {
  const servers = dns.getServers();
  if (
    process.platform === "win32" &&
    servers.length === 1 &&
    servers[0] === "127.0.0.1"
  ) {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
  }
}

// 개발 중 코드가 다시 로드되어도 연결이 계속 늘어나지 않도록 전역에 보관한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

export function getDb() {
  if (!globalForMongo.mongoClient) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
    }
    fixWindowsDns();
    globalForMongo.mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
  }
  // DB 이름은 MONGODB_URI에 적힌 것을 사용한다.
  return globalForMongo.mongoClient.db();
}
