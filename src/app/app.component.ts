import { Component , OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Interface
interface Post {
  userId?: number;
  id?: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Assignment';
   private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  // State variables
  posts: Post[] = [];
  showForm: boolean = false;
  errorMessage: string = '';
  
  // Form Model
  newPost: Post = {
    title: '',
    body: ''
  };

  ngOnInit() {
    this.fetchPosts();
  }

  // 1. Fetch Posts (GET)
  fetchPosts() {
    this.http.get<Post[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.posts = data;
        this.errorMessage = '';
      },
      error: (err) => {
        this.errorMessage = 'Failed to load posts from server.';
        console.error(err);
      }
    });
  }

  // Toggle the form visibility
  toggleForm() {
    this.showForm = !this.showForm;
    this.errorMessage = ''; // Clear errors on toggle
  }

  // 4. Create Post (POST)
  onSubmit() {
    // Basic validation
    if (!this.newPost.title || !this.newPost.body) {
      alert('Please fill in all fields');
      return;
    }

    // Prepare payload (JSONPlaceholder expects userId usually, defaulting to 1)
    const payload = { ...this.newPost, userId: 1 };

    this.http.post<Post>(this.apiUrl, payload).subscribe({
      next: (response) => {
        // IMPORTANT: JSONPlaceholder fakes the insert. It returns the object with ID 101,
        // but doesn't actually change the server data. We must manually append it to UI.
        
        // Add to the top of the list (or push to bottom)
        this.posts.unshift(response); 
        
        // Reset form
        this.newPost = { title: '', body: '' };
        this.showForm = false;
        this.errorMessage = '';
      },
      error: (err) => {
        // Bonus: Error Handling
        this.errorMessage = 'Failed to create post. Please try again.';
        console.error(err);
      }
    });
  }
}