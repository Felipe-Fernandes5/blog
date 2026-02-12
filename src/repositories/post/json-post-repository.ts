import { PostRepository } from "./post-repository";
import { PostModel } from "@/models/post/post-model";
import { resolve } from "path";
import { readFile } from "fs/promises";

const ROOT_DIR = process.cwd();
const JSON_POSTS_FILE_PATH = resolve(
  ROOT_DIR,
  "src",
  "db",
  "seed",
  "posts.json",
);

export class JsonPostRepository implements PostRepository {
  private async readFromDIsk(): Promise<PostModel[]> {
    const jsonContent = await readFile(JSON_POSTS_FILE_PATH, "utf-8");
    const parsedJson = JSON.parse(jsonContent);
    const { posts } = parsedJson.posts;

    return posts;
  }

  public async findAll(): Promise<PostModel[]> {
    const posts = await this.readFromDIsk();
    return posts;
  }

  public async findById(id: string): Promise<PostModel | null> {
    const posts = await this.findAll();
    const post = posts.find((post) => post.id === id);

    if (!post) {
      return null;
    }
    return post;
  }
}
export const postRepository = new JsonPostRepository();

console.log(JSON_POSTS_FILE_PATH);
