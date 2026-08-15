import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sale } from './entities/sale.entity';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';

@Injectable()
export class SalesService {
  constructor(
    @InjectRepository(Sale)
    private readonly salesRepository: Repository<Sale>,
  ) {}

  async create(userId: string, dto: CreateSaleDto): Promise<Sale> {
    const totalAmount = Number((dto.quantity * dto.unitPrice).toFixed(2));
    const sale = this.salesRepository.create({
      ...dto,
      totalAmount,
      userId,
    });
    return this.salesRepository.save(sale);
  }

  async findAll(userId: string): Promise<Sale[]> {
    return this.salesRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(userId: string, id: string): Promise<Sale> {
    const sale = await this.salesRepository.findOne({ where: { id, userId } });
    if (!sale) {
      throw new NotFoundException('Sale not found');
    }
    return sale;
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateSaleDto,
  ): Promise<Sale> {
    const sale = await this.findOne(userId, id);

    const quantity = dto.quantity ?? sale.quantity;
    const unitPrice = dto.unitPrice ?? Number(sale.unitPrice);
    const totalAmount = Number((quantity * unitPrice).toFixed(2));

    Object.assign(sale, dto, { totalAmount });
    return this.salesRepository.save(sale);
  }

  async remove(userId: string, id: string): Promise<{ message: string }> {
    const sale = await this.findOne(userId, id);
    await this.salesRepository.remove(sale);
    return { message: 'Sale deleted successfully' };
  }
}
