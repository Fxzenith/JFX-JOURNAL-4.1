
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  DocumentReference,
  Query,
  runTransaction,
  serverTimestamp,
  Firestore,
  query,
  where,
  orderBy,
  getDoc,
  setDoc,
} from 'firebase/firestore';
import {
  Trade,
  UserProfile,
  Note,
  tradeSchema,
  noteSchema,
  feedbackSchema,
  Feedback,
} from '@/lib/types';
import { tradeConverter, noteConverter, userProfileConverter } from './converters';

// Functions to get specific queries or references
export const getUserTradesQuery = (
  firestore: Firestore,
  userId: string
): Query<Trade> => {
  return query(
    collection(firestore, 'trades'),
    where('userId', '==', userId),
    orderBy('dateTime', 'desc')
  ).withConverter(tradeConverter);
};

export const getUserTradeDocRef = (
  firestore: Firestore,
  tradeId: string
): DocumentReference<Trade> => {
  return doc(firestore, 'trades', tradeId).withConverter(tradeConverter);
};

export const getUserProfileDocRef = (
  firestore: Firestore,
  userId: string
): DocumentReference<UserProfile> => {
  return doc(firestore, 'users', userId).withConverter(userProfileConverter);
};

export const getUserNotesQuery = (
  firestore: Firestore,
  userId: string
): Query<Note> => {
  return query(
    collection(firestore, 'notes'),
    where('userId', '==', userId)
  ).withConverter(noteConverter);
};

// CRUD operations
export const createTrade = async (
  firestore: Firestore,
  userId: string,
  tradeData: Omit<Trade, 'id' | 'userId'>
): Promise<string> => {
  const validatedTrade = tradeSchema.parse({ ...tradeData, userId });
  
  const tradesCollection = collection(firestore, 'trades');
  const docRef = await addDoc(tradesCollection, {
      ...validatedTrade,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updateTrade = async (
  firestore: Firestore,
  tradeId: string,
  tradeData: Partial<Trade>
): Promise<void> => {
  const tradeRef = doc(firestore, 'trades', tradeId);
  await updateDoc(tradeRef, { ...tradeData, updatedAt: serverTimestamp() });
};

export const deleteTrade = async (
  firestore: Firestore,
  tradeId: string
): Promise<void> => {
  const tradeRef = doc(firestore, 'trades', tradeId);
  await deleteDoc(tradeRef);
};

export const createNote = async (
  firestore: Firestore,
  userId: string,
  noteData: Omit<Note, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
): Promise<string> => {
  const validatedNote = noteSchema.parse({ ...noteData, userId });
  const notesCollection = collection(firestore, 'notes');
  const docRef = await addDoc(notesCollection, {
      ...validatedNote,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updateNote = async (
  firestore: Firestore,
  noteId: string,
  noteData: Partial<Note>
): Promise<void> => {
  const noteRef = doc(firestore, 'notes', noteId);
  await updateDoc(noteRef, { ...noteData, updatedAt: serverTimestamp() });
};

export const deleteNote = async (
  firestore: Firestore,
  noteId: string
): Promise<void> => {
  const noteRef = doc(firestore, 'notes', noteId);
  await deleteDoc(noteRef);
};

export const updateUserProfile = async (
  firestore: Firestore,
  userId: string,
  profileData: Partial<UserProfile>
): Promise<void> => {
  const profileRef = doc(firestore, 'users', userId);
  const docSnap = await getDoc(profileRef);
  if (docSnap.exists()) {
    await updateDoc(profileRef, { ...profileData, updatedAt: serverTimestamp() });
  } else {
    await setDoc(profileRef, { ...profileData, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }, { merge: true });
  }
};

export const updateUserProfileAvatar = async (
  firestore: Firestore,
  userId: string,
  photoURL: string
): Promise<void> => {
  await updateUserProfile(firestore, userId, { photoURL });
};

export const createFeedback = async (
  firestore: Firestore,
  feedbackData: Omit<Feedback, 'id' | 'createdAt'>
): Promise<void> => {
  const validatedFeedback = feedbackSchema.parse(feedbackData);
  const feedbackCollection = collection(firestore, 'feedback');
  await addDoc(feedbackCollection, {
    ...validatedFeedback,
    createdAt: serverTimestamp(),
  });
};
