import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/widgets/app_bar/mobile_actions.dart';
import 'package:monti_pallidi_website/widgets/app_bar/website_app_bar.dart';

class PageBase extends StatefulWidget {
  final GoRouterState state;
  final Widget child;

  const PageBase({
    super.key,
    required this.state,
    required this.child,
  });

  @override
  State<StatefulWidget> createState() => _PageBaseState();
}

class _PageBaseState extends State<PageBase>
    with SingleTickerProviderStateMixin {
  late AnimationController controller;

  @override
  void initState() {
    super.initState();

    controller = AnimationController(
      duration: const Duration(milliseconds: 500),
      reverseDuration: const Duration(milliseconds: 200),
      value: 0,
      vsync: this,
    );
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  _toggleAnimation() {
    if (controller.status == AnimationStatus.dismissed ||
        controller.status == AnimationStatus.reverse) {
      controller.forward();
    } else {
      controller.reverse();
    }
  }

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;
    return AnimatedBuilder(
      animation: controller,
      builder: (context, child) {
        return Scaffold(
          appBar: WebsiteAppBar(
            state: widget.state,
            isMobile: isMobile,
            isMobileOpen: controller.status == AnimationStatus.forward ||
                controller.status == AnimationStatus.completed,
            onMobileToggle: _toggleAnimation,
          ),
          body: Stack(
            children: [
              widget.child,
              if (isMobile) ...[
                MobileActions(
                  controller: controller,
                  state: widget.state,
                  onActionClick: _toggleAnimation,
                ),
              ],
            ],
          ),
        );
      },
    );
  }
}
