"""add_trip_expenses_flexible_billing_and_bookings

Revision ID: d3e4f5a6b7c8
Revises: c2d3e4f5a6b7
Create Date: 2026-12-15 23:21:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'd3e4f5a6b7c8'
down_revision: Union[str, None] = 'c2d3e4f5a6b7'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    conn = op.get_bind()
    insp = sa.inspect(conn)
    tables = insp.get_table_names()

    if 'trip_expenses' not in tables:
        op.create_table(
            'trip_expenses',
            sa.Column('id', sa.String(length=36), primary_key=True),
            sa.Column('trip_id', sa.String(length=36), sa.ForeignKey('trips.id', ondelete='CASCADE'), nullable=False),
            sa.Column('client_uuid', sa.String(length=36), nullable=False),
            sa.Column('category', sa.String(length=20), nullable=False),
            sa.Column('amount', sa.Float(), nullable=False),
            sa.Column('liters', sa.Float(), nullable=True),
            sa.Column('note', sa.String(length=255), nullable=True),
            sa.Column('receipt_url', sa.String(length=500), nullable=True),
            sa.Column('logged_at', sa.DateTime(timezone=True), nullable=False),
            sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        )
        op.create_index('ix_trip_expenses_trip_id', 'trip_expenses', ['trip_id'])
        op.create_index('ix_trip_expenses_client_uuid', 'trip_expenses', ['client_uuid'], unique=True)
        op.create_index('ix_trip_expenses_category', 'trip_expenses', ['category'])

    if 'trips' in tables:
        trip_cols = [col['name'] for col in insp.get_columns('trips')]
        if 'billing_mode' not in trip_cols:
            op.add_column('trips', sa.Column('billing_mode', sa.String(length=30), nullable=False, server_default='per_km'))
        if 'rate_per_km' not in trip_cols:
            op.add_column('trips', sa.Column('rate_per_km', sa.Float(), nullable=False, server_default='25.0'))
        if 'day_rent_rate' not in trip_cols:
            op.add_column('trips', sa.Column('day_rent_rate', sa.Float(), nullable=False, server_default='6000.0'))
        if 'num_days' not in trip_cols:
            op.add_column('trips', sa.Column('num_days', sa.Float(), nullable=False, server_default='1.0'))
        if 'custom_total_rent' not in trip_cols:
            op.add_column('trips', sa.Column('custom_total_rent', sa.Float(), nullable=True))
        if 'include_toll_parking_in_bill' not in trip_cols:
            op.add_column('trips', sa.Column('include_toll_parking_in_bill', sa.Boolean(), nullable=False, server_default=sa.true()))
        if 'advance_amount' not in trip_cols:
            op.add_column('trips', sa.Column('advance_amount', sa.Float(), nullable=False, server_default='0.0'))
        if 'manual_total_km' not in trip_cols:
            op.add_column('trips', sa.Column('manual_total_km', sa.Float(), nullable=True))
        if 'booking_id' not in trip_cols:
            op.add_column('trips', sa.Column('booking_id', sa.String(length=36), nullable=True))

    if 'booking_calendar_events' in tables:
        cal_cols = [col['name'] for col in insp.get_columns('booking_calendar_events')]
        if 'billing_mode' not in cal_cols:
            op.add_column('booking_calendar_events', sa.Column('billing_mode', sa.String(length=30), nullable=False, server_default='per_km'))
        if 'agreed_rate' not in cal_cols:
            op.add_column('booking_calendar_events', sa.Column('agreed_rate', sa.Float(), nullable=False, server_default='25.0'))
        if 'advance_amount' not in cal_cols:
            op.add_column('booking_calendar_events', sa.Column('advance_amount', sa.Float(), nullable=False, server_default='0.0'))


def downgrade() -> None:
    op.drop_column('booking_calendar_events', 'advance_amount')
    op.drop_column('booking_calendar_events', 'agreed_rate')
    op.drop_column('booking_calendar_events', 'billing_mode')

    op.drop_column('trips', 'booking_id')
    op.drop_column('trips', 'manual_total_km')
    op.drop_column('trips', 'advance_amount')
    op.drop_column('trips', 'include_toll_parking_in_bill')
    op.drop_column('trips', 'custom_total_rent')
    op.drop_column('trips', 'num_days')
    op.drop_column('trips', 'day_rent_rate')
    op.drop_column('trips', 'rate_per_km')
    op.drop_column('trips', 'billing_mode')

    op.drop_table('trip_expenses')
