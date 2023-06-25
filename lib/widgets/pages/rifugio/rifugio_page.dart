import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/pages/footer.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/restaurant_section.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/rooms_section.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/shuttle_service_section.dart';
import 'package:monti_pallidi_website/widgets/smooth_scroll.dart';

class RifugioPage extends StatelessWidget {
  const RifugioPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Builder(
      builder: (context) {
        return CustomScrollView(
          slivers: [
            SliverOverlapInjector(
              handle: NestedScrollView.sliverOverlapAbsorberHandleFor(context),
            ),
            SliverList.list(
              children: const [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    RoomsSection(),
                    RestaurantSection(),
                    ShuttleServiceSection(),
                    Footer(),
                  ],
                ),
              ],
            ),
          ],
        );
      },
    );
  }
}
