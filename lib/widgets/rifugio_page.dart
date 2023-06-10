import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/constrainted_list.dart';
import 'package:monti_pallidi_website/widgets/restaurant_section.dart';
import 'package:monti_pallidi_website/widgets/rooms_section.dart';
import 'package:monti_pallidi_website/widgets/shuttle_service_section.dart';

class RifugioPage extends StatelessWidget {
  const RifugioPage({super.key});

  @override
  Widget build(BuildContext context) {
    return const ConstraintedList(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          RoomsSection(),
          RestaurantSection(),
          ShuttleServiceSection(),
        ],
      ),
    );
  }
}
