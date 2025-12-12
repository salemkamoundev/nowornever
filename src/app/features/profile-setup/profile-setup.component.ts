import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Firebase Imports
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { Auth, signInAnonymously } from '@angular/fire/auth';

@Component({
  selector: 'app-profile-setup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile-setup.component.html',
  styles: []
})
export class ProfileSetupComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private firestore = inject(Firestore);
  private storage = inject(Storage);
  private auth = inject(Auth);

  isSubmitting = signal(false);
  photoPreview = signal<string | null>(null);
  errorMessage = signal<string | null>(null);
  
  selectedFile: File | null = null;

  profileForm = this.fb.group({
    nickname: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]],
    tagline: ['', [Validators.required, Validators.maxLength(50)]],
    gender: ['everyone', Validators.required],
    lookingFor: ['everyone', Validators.required]
  });

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image too large (max 5MB)");
        return;
      }
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = (e) => this.photoPreview.set(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  }

  async onSubmit() {
    // CONDITION MODIFIÉE : On ne vérifie plus !this.selectedFile
    if (this.profileForm.invalid) {
      this.errorMessage.set("Please fill the required fields.");
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);
    
    try {
      // 1. Auth Anonyme
      let currentUser = this.auth.currentUser;
      if (!currentUser) {
        const userCredential = await signInAnonymously(this.auth);
        currentUser = userCredential.user;
      }
      const userId = currentUser.uid;

      // 2. Gestion de la Photo (Upload OU Avatar par défaut)
      let photoURL = '';

      if (this.selectedFile) {
        // Cas A : L'utilisateur a mis une photo -> Upload
        const filePath = `profiles/${userId}_${Date.now()}.jpg`;
        const storageRef = ref(this.storage, filePath);
        const uploadResult = await uploadBytes(storageRef, this.selectedFile);
        photoURL = await getDownloadURL(uploadResult.ref);
      } else {
        // Cas B : Pas de photo -> Génération d'avatar
        const name = this.profileForm.value.nickname || 'User';
        // Utilisation de UI Avatars pour un placeholder propre
        photoURL = `https://ui-avatars.com/api/?name=${name}&background=random&color=fff&size=256`;
      }

      // 3. Firestore
      const userDocRef = doc(this.firestore, `users/${userId}`);
      
      const profileData = {
        uid: userId,
        nickname: this.profileForm.value.nickname,
        tagline: this.profileForm.value.tagline,
        gender: this.profileForm.value.gender,
        lookingFor: this.profileForm.value.lookingFor,
        photoURL: photoURL,
        isActive: true,
        createdAt: new Date().toISOString(),
        expiresAt: this.getExpirationTime()
      };

      await setDoc(userDocRef, profileData);
      
      this.router.navigate(['/radar']);

    } catch (error: any) {
      console.error('Erreur Setup:', error);
      this.errorMessage.set("Error: " + error.message);
    } finally {
      this.isSubmitting.set(false);
    }
  }

  private getExpirationTime(): string {
    const now = new Date();
    const target = new Date();
    target.setHours(6, 0, 0, 0);
    if (now.getHours() >= 6) {
      target.setDate(target.getDate() + 1);
    }
    return target.toISOString();
  }
}
