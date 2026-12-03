import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('should create a community', () => {
    const community = service.create({
      name: 'Technology Community',
      description: 'For developers',
      type: 'Technology',
    });

    expect(community.id).toBeDefined();
    expect(community.name).toBe('Technology Community');
    expect(community.createdAt).toBeInstanceOf(Date);
  });

  it('should return all communities', () => {
    service.create({
      name: 'Technology Community',
      description: 'For developers',
      type: 'Technology',
    });

    expect(service.findAll()).toHaveLength(1);
  });

  it('should search communities by name', () => {
    service.create({
      name: 'Technology Community',
      description: 'For developers',
      type: 'Technology',
    });

    expect(service.findAll('technology')).toHaveLength(1);
    expect(service.findAll('sports')).toHaveLength(0);
  });

  it('should find a community by ID', () => {
    const created = service.create({
      name: 'Technology Community',
      description: 'For developers',
      type: 'Technology',
    });

    expect(service.findOne(created.id)).toEqual(created);
  });

  it('should throw NotFoundException for a missing community', () => {
    expect(() => service.findOne('invalid-id')).toThrow(
      NotFoundException,
    );
  });
});
