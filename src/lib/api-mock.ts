import { getAdminRegionBySlug } from "@/data/morocco-admin-regions";
import { mockCategories } from "@/data/mock-categories";
import { mockCertifications } from "@/data/mock-certifications";
import { mockCooperatives } from "@/data/mock-cooperatives";
import { mockProducts } from "@/data/mock-products";
import { mockRegions } from "@/data/mock-regions";
import { mockReviewsByProduct } from "@/data/mock-reviews";
import type { ApiSuccess } from "@/types/api";
import type { Cooperative } from "@/types/cooperative";
import type { Produit } from "@/types/product";

function success<T>(data: T, message = "Operation successful"): ApiSuccess<T> {
  return { success: true, message, data };
}

export async function getRegions() {
  return success(mockRegions);
}

export async function getCategories() {
  return success(mockCategories);
}

export async function getCertifications() {
  return success(mockCertifications);
}

export async function getCooperatives() {
  return success(mockCooperatives);
}

export async function getCooperativeById(id: string) {
  const cooperative = mockCooperatives.find((c) => c.id === id);
  if (!cooperative) return null;
  return success(cooperative);
}

export async function getProducts() {
  return success(mockProducts);
}

export async function getProductById(id: string) {
  const produit = mockProducts.find((p) => p.id === id);
  if (!produit) return null;
  return success(produit);
}

export async function getProductReviews(id: string) {
  const avis = mockReviewsByProduct[id] ?? [];
  return success(avis);
}

export function getProductsByCooperative(coopId: string): Produit[] {
  return mockProducts.filter((p) => p.cooperative.id === coopId);
}

export function getCooperative(id: string): Cooperative | undefined {
  return mockCooperatives.find((c) => c.id === id);
}

export function getProduct(id: string): Produit | undefined {
  return mockProducts.find((p) => p.id === id);
}

export function getFeaturedProducts(limit = 4): Produit[] {
  return mockProducts.slice(0, limit);
}

export function getFeaturedCooperatives(limit = 3) {
  return mockCooperatives.slice(0, limit);
}

export function getCooperativesByRegion(regionId: string): Cooperative[] {
  return mockCooperatives.filter((c) => c.region.id === regionId);
}

export function getCooperativesByRegionSlug(slug: string): Cooperative[] {
  const admin = getAdminRegionBySlug(slug);
  if (!admin?.mockRegionId) return [];
  return getCooperativesByRegion(admin.mockRegionId);
}
